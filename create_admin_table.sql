-- =======================================================
-- QUERY TABEL ADMIN (HANYA KOLOM NAMA & NO_HP)
-- Database: absensi_KA | PostgreSQL
-- =======================================================

-- OPSI 1 (DIREKOMENDASIKAN KARENA TABEL MASIH KOSONG):
-- Hapus tabel lama dan buat baru yang bersih hanya dengan kolom nama dan no_hp
DROP TABLE IF EXISTS public.admin CASCADE;

CREATE TABLE public.admin (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    no_hp VARCHAR(30) UNIQUE NOT NULL
);

-- Tambahkan Data Admin (Teknisi Sistem & Super Admin)
INSERT INTO public.admin (nama, no_hp) VALUES
('Yoga Candra Putra (Admin Utama & Teknisi)', '6282258756166'),
('BIBIKA FIRMANSYAH', '62895633142418'),
('SAIFUR ROFI''I', '6285713814925'),
('DIKA AHMAD SAPUTRA', '6281234205845'),
('Mutia Alma Sovia', '6285196293827'),
('Muhammad Ibnu Reza', '6289698926555');
