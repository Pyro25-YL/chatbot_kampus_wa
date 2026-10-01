process.env.TZ = 'Asia/Jakarta';
const moment = require('moment');
const pool = require('./db');
const { deteksiWaktu } = require('./utils');

// --- 1. STATE MANAGEMENT UNTUK DOSEN ---
const DOSEN_CHAT_STATE = new Map();

const normalizePhone = (phone) => {
    if (!phone) return '';
    let p = String(phone).replace(/\D/g, '');
    if (p.startsWith('0')) p = '62' + p.slice(1);
    return p;
};

const getDosenState = (dosenPhone) => {
    const clean = normalizePhone(dosenPhone);
    return DOSEN_CHAT_STATE.get(clean) || null;
};

const setDosenState = (dosenPhone, state) => {
    const clean = normalizePhone(dosenPhone);
    DOSEN_CHAT_STATE.set(clean, state);
};

const clearDosenState = (dosenPhone) => {
    const clean = normalizePhone(dosenPhone);
    DOSEN_CHAT_STATE.delete(clean);
};

// --- 2. LOGIKA REMINDER TUGAS ---

/**
 * Logika Penentu Jeda Reminder Tugas
 */
const checkReminderUrgency = (deadline) => {
    const now = moment();
    const target = moment(deadline);
    const diffInHours = target.diff(now, 'hours');

    if (diffInHours < 0) return 'expired';
    if (diffInHours <= 48) return 'hourly';
    return 'daily';
};

/**
 * Pengirim Reminder Tugas dari PostgreSQL (Dipanggil via Cron)
 */
const runTaskReminder = async (client) => {
    try {
        const query = `
            SELECT t.*, k.group_id_wa 
            FROM tugas t
            JOIN kelas k ON t.kelas_id = k.id
            WHERE t.status = 'active' AND t.is_done = false
        `;
        const res = await pool.query(query);
        const dbTugas = res.rows;

        dbTugas.forEach(tugas => {
            const urgency = checkReminderUrgency(tugas.deadline);
            const targetJid = tugas.group_id_wa;
            const namaTugas = tugas.nama_tugas;
            
            if (!targetJid) return;

            if (urgency === 'hourly') {
                client.sendMessage(targetJid, `🚨 *DEADLINE DEKAT!* Tugas: "${namaTugas}" kurang dari 2 hari lagi!`);
            } else if (urgency === 'daily') {
                client.sendMessage(targetJid, `📌 *Reminder Harian:* Jangan lupa kerjakan "${namaTugas}".`);
            }
        });
    } catch (err) {
        console.error('Error running task reminder:', err.message);
    }
};

// --- 3. LOGIKA REMINDER & INTERAKSI KONFIRMASI MENGAJAR DOSEN ---

/**
 * Pemicu Pengingat & Konfirmasi Mengajar Dosen Hari Ini (Dipanggil Pagi Hari via Cron / Manual)
 */
const runDosenReminder = async (client) => {
    try {
        const daysID = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu'];
        const now = new Date();
        const hariIni = daysID[now.getDay()];

        // Query Jadwal perkuliahan hari ini yang memiliki nomor WA dosen
        const query = `
            SELECT 
                j.id_jadwal,
                j.hari,
                j.jam_mulai,
                j.jam_selesai,
                j.matkul,
                j.ruangan,
                COALESCE(d.nama, j.dosen) AS nama_dosen,
                d.no_hp AS wa_dosen,
                k.id AS kelas_id,
                k.nama_kelas,
                k.group_id_wa AS chat_id
            FROM jadwal j
            JOIN dosen d ON (
                LOWER(TRIM(j.dosen)) = LOWER(TRIM(d.nama))
                OR LOWER(TRIM(j.dosen)) LIKE LOWER(TRIM(d.nama)) || '%'
                OR LOWER(TRIM(d.nama)) LIKE LOWER(TRIM(j.dosen)) || '%'
            )
            JOIN kelas k ON j.kelas_id = k.id
            WHERE LOWER(j.hari) = $1 AND d.no_hp IS NOT NULL AND d.no_hp != ''
            ORDER BY j.jam_mulai ASC
        `;
        const res = await pool.query(query, [hariIni]);
        const dbJadwalHariIni = res.rows;

        console.log(`📋 [REMINDER DOSEN] Menemukan ${dbJadwalHariIni.length} jadwal kuliah untuk hari ${hariIni}.`);

        for (const jadwal of dbJadwalHariIni) {
            let phone = normalizePhone(jadwal.wa_dosen);
            if (phone.length < 9) continue;

            const targetPhone = `${phone}@c.us`;
            const jamStr = jadwal.jam_mulai ? jadwal.jam_mulai.substring(0, 5) : '08:00';
            const ruangStr = jadwal.ruangan || 'Ruang Kuliah';

            setDosenState(phone, {
                step: 'WAITING_ATTENDANCE',
                idJadwal: jadwal.id_jadwal,
                grupId: jadwal.chat_id,
                kelasId: jadwal.kelas_id,
                matkul: jadwal.matkul,
                kelas: jadwal.nama_kelas,
                dosen: jadwal.nama_dosen,
                jamMulai: jamStr,
                ruangan: ruangStr
            });

            // Template pesan konfirmasi kesediaan mengajar (sesuai simulasi)
            const templatePesan = `Selamat pagi Bapak/Ibu Dosen. Hari ini terjadwal perkuliahan *${jadwal.matkul}* (${jamStr} WIB) di ${ruangStr}. Apakah berkenan hadir?`;
            
            await client.sendMessage(targetPhone, templatePesan)
                .then(() => console.log(`📤 [REMINDER DOSEN] Berhasil mengirim konfirmasi ke ${jadwal.nama_dosen} (${targetPhone})`))
                .catch(err => console.error(`❌ [REMINDER DOSEN ERROR] Gagal mengirim ke ${targetPhone}:`, err.message));
        }
        return dbJadwalHariIni.length;
    } catch (err) {
        console.error('Error running dosen reminder:', err.message);
        return 0;
    }
};

/**
 * Handler interaktif balasan pesan dari Dosen (Hadir / Tidak / PJ / Jadwal Pengganti)
 */
const handleDosenResponse = async (msg, client) => {
    try {
        let rawSender = msg.author || msg.from || "";
        let senderClean = normalizePhone(rawSender.split('@')[0].split(':')[0]);

        try {
            const contact = await msg.getContact().catch(() => null);
            if (contact && contact.number) {
                let cNum = normalizePhone(contact.number);
                if (cNum.length >= 9) senderClean = cNum;
            }
        } catch (e) {}

        let state = getDosenState(senderClean);

        // Jika state belum ada di memori (misal bot baru restart atau dosen langsung chat),
        // cek apakah nomor pengirim adalah dosen yang memiliki jadwal hari ini di database
        if (!state) {
            const variants = [
                senderClean,
                senderClean.replace(/^62/, '0'),
                senderClean.startsWith('0') ? '62' + senderClean.slice(1) : senderClean
            ].filter(Boolean);

            const resDosen = await pool.query(
                `SELECT * FROM dosen WHERE no_hp = ANY($1::text[])`,
                [variants]
            );

            if (resDosen.rows.length > 0) {
                const dosenNama = resDosen.rows[0].nama;
                const daysID = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu'];
                const hariIni = daysID[new Date().getDay()];

                const resJadwal = await pool.query(`
                    SELECT 
                        j.id_jadwal, j.hari, j.jam_mulai, j.jam_selesai, j.matkul, j.ruangan,
                        k.id AS kelas_id, k.nama_kelas, k.group_id_wa AS chat_id
                    FROM jadwal j
                    JOIN kelas k ON j.kelas_id = k.id
                    WHERE LOWER(j.hari) = $1 AND (
                        LOWER(TRIM(j.dosen)) = LOWER(TRIM($2))
                        OR LOWER(TRIM(j.dosen)) LIKE LOWER(TRIM($2)) || '%'
                        OR LOWER(TRIM($2)) LIKE LOWER(TRIM(j.dosen)) || '%'
                    )
                    ORDER BY j.jam_mulai ASC
                    LIMIT 1
                `, [hariIni, dosenNama]);

                if (resJadwal.rows.length > 0) {
                    const j = resJadwal.rows[0];
                    state = {
                        step: 'WAITING_ATTENDANCE',
                        idJadwal: j.id_jadwal,
                        grupId: j.chat_id,
                        kelasId: j.kelas_id,
                        matkul: j.matkul,
                        kelas: j.nama_kelas,
                        dosen: dosenNama,
                        jamMulai: j.jam_mulai ? j.jam_mulai.substring(0, 5) : '08:00',
                        ruangan: j.ruangan || 'Ruang Kuliah'
                    };
                    setDosenState(senderClean, state);
                }
            }
        }

        // Jika bukan sesi dosen yang sedang aktif, abaikan agar diproses handler reguler
        if (!state) return false;

        const body = (msg.body || '').trim().toLowerCase();

        // ─── TAHAP 1: MENUNGGU JAWABAN HADIR / TIDAK ───
        if (state.step === 'WAITING_ATTENDANCE') {
            // Dosen Membalas Hadir / Masuk
            if (
                body === 'hadir' || body === 'masuk' || 
                body.includes('hadir') || body.includes('masuk') || 
                body.includes('bisa hadir') || body.includes('bisa masuk') ||
                body.includes('siap mengajar')
            ) {
                // Notifikasi ke Grup Kelas
                if (state.grupId) {
                    const pesanGrup = `📢 *PENGUMUMAN PERKULIAHAN*\n━━━━━━━━━━━━━━━━━━━━━━━━\n` +
                                      `Mata Kuliah: *${state.matkul}*\n` +
                                      `Kelas: *${(state.kelas || '').toUpperCase()}*\n` +
                                      `Dosen Pengampu: *${state.dosen}*\n` +
                                      `Status Dosen: ✅ *HADIR / MASUK*\n\n` +
                                      `Perkuliahan siap dimulai tepat waktu. Silakan rekan-rekan mahasiswa bersiap di ruang kelas. Terima kasih.`;
                    await client.sendMessage(state.grupId, pesanGrup).catch(() => {});
                }

                await msg.reply('Baik Bapak/Ibu, terima kasih. Konfirmasi kehadiran telah saya teruskan ke grup kelas.');
                clearDosenState(senderClean);
                return true;
            }

            // Dosen Membalas Tidak / Absen
            if (
                body === 'tidak' || body === 'absen' || 
                body.includes('tidak') || body.includes('absen') || 
                body.includes('berhalangan') || body.includes('kosong') || 
                body.includes('gak bisa') || body.includes('ga bisa')
            ) {
                state.step = 'WAITING_REPLACEMENT_OPTION';
                setDosenState(senderClean, state);

                const opsiPesan = `Baik Bapak/Ibu. Apakah ingin melimpahkan koordinasi ke PJ Matkul (balas 'PJ') atau menjadwalkan kuliah pengganti langsung (contoh: 'Selasa jam 10 di Lab 2')?`;
                await msg.reply(opsiPesan);
                return true;
            }

            // Pesan tidak dikenali pada tahap 1
            await msg.reply('Mohon maaf Bapak/Ibu, bisa diperjelas apakah hari ini *Hadir* atau *Tidak*?');
            return true;
        }

        // ─── TAHAP 2: MENUNGGU JAWABAN PJ ATAU JADWAL PENGGANTI ───
        if (state.step === 'WAITING_REPLACEMENT_OPTION') {
            // Opsi 1: Dosen memilih delegasikan ke PJ
            if (body === 'pj' || body.includes('pj') || body.includes('koordinasi') || body.includes('serahkan') || body.includes('hubungi pj')) {
                if (state.grupId) {
                    const pesanGrup = `📢 *INFORMASI PERKULIAHAN*\n━━━━━━━━━━━━━━━━━━━━━━━━\n` +
                                      `Mata Kuliah: *${state.matkul}*\n` +
                                      `Kelas: *${(state.kelas || '').toUpperCase()}*\n` +
                                      `Dosen Pengampu: *${state.dosen}*\n` +
                                      `Status Kuliah: ❌ *TIDAK MASUK / KOSONG*\n\n` +
                                      `💡 *Catatan:* Dosen berhalangan hadir dan meminta *Penanggung Jawab (PJ) Matkul* untuk segera berkoordinasi dengan beliau guna menentukan jadwal kuliah pengganti.`;
                    await client.sendMessage(state.grupId, pesanGrup).catch(() => {});
                }

                await msg.reply('Baik Bapak/Ibu, informasi sudah diteruskan ke grup kelas. PJ mata kuliah akan segera berkoordinasi dengan Bapak/Ibu.');
                clearDosenState(senderClean);
                return true;
            }

            // Opsi 2: Dosen menentukan jadwal pengganti langsung (contoh: "Selasa jam 10 di Lab 2")
            const jadwalPengganti = msg.body.trim();
            const waktuDeteksi = deteksiWaktu(jadwalPengganti);
            const now = new Date();
            const tglAsliSql = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
            
            let tglBaruSql = tglAsliSql;
            let jamMulaiBaru = '08:00:00';
            let jamSelesaiBaru = '10:00:00';
            let ruanganBaru = state.ruangan || 'Ruang Kuliah';

            if (waktuDeteksi) {
                const y = waktuDeteksi.getFullYear();
                const m = String(waktuDeteksi.getMonth() + 1).padStart(2, '0');
                const d = String(waktuDeteksi.getDate()).padStart(2, '0');
                tglBaruSql = `${y}-${m}-${d}`;

                const h = String(waktuDeteksi.getHours()).padStart(2, '0');
                const min = String(waktuDeteksi.getMinutes()).padStart(2, '0');
                jamMulaiBaru = `${h}:${min}:00`;

                let endH = waktuDeteksi.getHours() + 2;
                if (endH >= 24) endH = 23;
                jamSelesaiBaru = `${String(endH).padStart(2, '0')}:${min}:00`;
            }

            const matchRuang = jadwalPengganti.match(/(?:di|ruang|ruangan|lab)\s+([a-zA-Z0-9\s]+?)(?:\s+(?:jam|pukul|hari|tgl|tanggal)|$)/i);
            if (matchRuang && matchRuang[1]) {
                ruanganBaru = matchRuang[1].trim();
            }

            // Simpan ke tabel jadwal_khusus
            try {
                await pool.query(
                    `INSERT INTO jadwal_khusus (id_jadwal, tanggal_asli, status_perubahan, tanggal_baru, jam_mulai_baru, jam_selesai_baru, ruangan)
                     VALUES ($1, $2, $3, $4, $5, $6, $7)`,
                    [state.idJadwal, tglAsliSql, 'Kelas Pengganti', tglBaruSql, jamMulaiBaru, jamSelesaiBaru, ruanganBaru]
                );
            } catch (errDb) {
                console.error('Error insert jadwal_khusus dari respon dosen:', errDb.message);
            }

            // Pengumuman ke Grup Kelas
            if (state.grupId) {
                const pesanGrup = `📢 *PERUBAHAN JADWAL KULIAH (MAKE-UP CLASS)*\n━━━━━━━━━━━━━━━━━━━━━━━━\n` +
                                  `Mata Kuliah: *${state.matkul}*\n` +
                                  `Kelas: *${(state.kelas || '').toUpperCase()}*\n` +
                                  `Dosen Pengampu: *${state.dosen}*\n` +
                                  `Status Hari Ini: ❌ *TIDAK MASUK*\n\n` +
                                  `⏳ *JADWAL KULIAH PENGGANTI:*\n` +
                                  `➔ *${jadwalPengganti}*\n\n` +
                                  `Dimohon seluruh mahasiswa kelas untuk memperhatikan jadwal baru tersebut. Terima kasih.`;
                await client.sendMessage(state.grupId, pesanGrup).catch(() => {});
            }

            // Konfirmasi balasan ke Dosen persis sesuai simulasi
            await msg.reply(`☑ Siap, jadwal pengganti berhasil dicatat dan diumumkan ke grup kelas ${state.kelas || ''}!`);
            clearDosenState(senderClean);
            return true;
        }

        return false;
    } catch (err) {
        console.error('Error on handleDosenResponse:', err.message);
        return false;
    }
};

module.exports = { 
    checkReminderUrgency, 
    runTaskReminder, 
    runDosenReminder, 
    handleDosenResponse,
    setDosenState,
    getDosenState,
    clearDosenState
};