// lib/logic_chat.js
const { trackMenuList, trackTutorialList, buildMenuCategoryListText, buildTutorialCategoryListText } = require('./menu');

const handleChatLogic = async (intent, context) => {
    // Ambil variabel dari context (db diganti pool untuk PostgreSQL)
    const { msg, result, idGrup, text, pool } = context;

    // Bersihkan isi pesan user
    const textClean = (text || msg.body || '').trim();
    const balasanUser = textClean.toLowerCase();

    // ==========================================================
    // 1. LOGIKA RESPON KHUSUS DOSEN (DELEGASI KE REMINDER.JS)
    // ==========================================================
    if (context.isDosen) {
        const { handleDosenResponse } = require('./reminder');
        const handled = await handleDosenResponse(msg, context.client).catch(() => false);
        if (handled) return;
    }

    // ==========================================================
    // 2. SWITCH CASE INTENT (ROUTING INTENT BOT)
    // ==========================================================
    switch (intent) {
        // --- MENU & NAVIGASI ---
        case 'menu.lihat':
            await msg.reply(buildMenuCategoryListText());
            trackMenuList(idGrup);
            break;
        
        case 'tutorial.lihat':
            await msg.reply(buildTutorialCategoryListText());
            trackTutorialList(idGrup);
            break;

        // --- OBROLAN SANTAI ---
        case 'chat.tawa':
        case 'obrolan.bebas':
        case 'chat.ai':
            if (result && result.answer) {
                await msg.reply(result.answer);
            } else {
                await msg.reply("Halo! Ada yang bisa dibantu? 😄");
            }
            break;

        // --- FALLBACK (GAK NGERTI / CHAT BIASE) ---
        default:
            if (result && result.answer) {
                await msg.reply(result.answer);
            } else {
                await msg.reply("Halo! Ada yang bisa saya bantu? Ketik *menu* untuk melihat daftar fitur yang tersedia. 😊");
            }
            break;
    }
};

module.exports = { handleChatLogic };