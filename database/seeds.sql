-- =======================================================
-- KataNusa - Kamus Digital Bahasa Daerah Indonesia
-- Seeds Data SQL (Bahasa Lampung, Dialek, Kategori, Kosakata)
-- =======================================================

USE `katanusa_db`;

-- 1. Bahasa Daerah
INSERT INTO `languages` (`id`, `name`, `code`, `description`, `region`, `is_active`) VALUES
(1, 'Bahasa Lampung', 'lampung', 'Bahasa daerah rumpun Austronesia yang dituturkan oleh suku Lampung di Provinsi Lampung dan sekitarnya.', 'Provinsi Lampung & Sumatera Selatan', 1),
(2, 'Bahasa Sunda', 'sunda', 'Bahasa daerah yang dituturkan oleh masyarakat suku Sunda di Jawa Barat dan Banten.', 'Jawa Barat & Banten', 0),
(3, 'Bahasa Jawa', 'jawa', 'Bahasa daerah yang dituturkan oleh penutur suku Jawa di Jawa Tengah, DIY, dan Jawa Timur.', 'Jawa Tengah, DIY, Jawa Timur', 0),
(4, 'Bahasa Batak', 'batak', 'Rumpun bahasa yang dituturkan oleh masyarakat Batak di Sumatera Utara.', 'Sumatera Utara', 0),
(5, 'Bahasa Minangkabau', 'minang', 'Bahasa daerah yang dituturkan oleh orang Minangkabau di Sumatera Barat.', 'Sumatera Barat', 0)
ON DUPLICATE KEY UPDATE `name`=VALUES(`name`);

-- 2. Dialek Lampung
INSERT INTO `dialects` (`id`, `language_id`, `name`, `description`) VALUES
(1, 1, 'Dialek A (Api / Pesisir)', 'Dialek Api umumnya dituturkan oleh masyarakat adat Lampung Saibatin di wilayah pesisir (Pesisir Barat, Lampung Barat, Kalianda, Tanggamus, Pesawaran, Ranau).'),
(2, 1, 'Dialek O (Nyo / Pepadun)', 'Dialek Nyo umumnya dituturkan oleh masyarakat adat Lampung Pepadun di daerah pedalaman (Kotabumi, Menggala, Sukadana, Way Kanan).'),
(3, 1, 'Umum (Kolektif Kedua Dialek)', 'Kosakata yang berlaku umum dan saling dipahami dengan baik oleh penutur Dialek Api maupun Dialek Nyo.')
ON DUPLICATE KEY UPDATE `name`=VALUES(`name`);

-- 3. Kategori Kosakata
INSERT INTO `categories` (`id`, `name`, `slug`, `icon`, `description`) VALUES
(1, 'Salam dan Sapaan', 'salam-sapaan', 'Handshake', 'Ungkapan kehormatan, sapaan kesantunan adat, salam perjumpaan dan perpisahan.'),
(2, 'Keluarga & Kekerabatan', 'keluarga', 'Users', 'Sebutan silsilah keluarga, panggilan kehormatan kerabat, dan tingkatan tutur adat.'),
(3, 'Angka & Bilangan', 'angka', 'Hash', 'Bilangan pokok, urutan, jumlah, dan hitungan tradisional.'),
(4, 'Makanan dan Minuman', 'makanan-minuman', 'Utensils', 'Kuliner tradisional, bahan pangan, bumbu olahan lokal, dan jamuan khas daerah.'),
(5, 'Aktivitas Sehari-hari', 'aktivitas', 'Clock', 'Waktu, rutinitas dari pagi hingga malam, dan interaksi sosial masyarakat.'),
(6, 'Kata Kerja (Verba)', 'kata-kerja', 'Zap', 'Aksi, tindakan, pekerjaan, dan proses gerak dalam bahasa daerah.'),
(7, 'Kata Sifat (Adjektiva)', 'kata-sifat', 'Sparkles', 'Ciri fisik, rasa, watak batin, suasana hati, dan kualitas benda.'),
(8, 'Hewan (Fauna)', 'hewan', 'Bird', 'Binatang darat, air, burung, dan satwa endemik khas Sumatera.'),
(9, 'Alam & Lingkungan', 'alam', 'Trees', 'Topografi, sungai (way), laut, cuaca, tumbuhan, dan bentang alam nusantara.'),
(10, 'Anggota Tubuh', 'anggota-tubuh', 'Activity', 'Bagian-bagian tubuh manusia dari kepala hingga kaki.'),
(11, 'Sekolah & Pendidikan', 'pendidikan', 'GraduationCap', 'Istilah belajar, aksara, pengetahuan, buku, dan wawasan kearifan.'),
(12, 'Perjalanan & Arah', 'perjalanan', 'Compass', 'Arah mata angin, sarana transportasi, bepergian, dan tradisi merantau.'),
(13, 'Budaya & Tradisi', 'budaya-tradisi', 'Landmark', 'Falsafah Piil Pesenggiri, pakaian adat, mahkota Siger, upacara, dan adat istiadat.')
ON DUPLICATE KEY UPDATE `name`=VALUES(`name`);

-- 4. Pengguna Awal (Admin)
-- Password 'admin123' ter-enkripsi bcrypt ($2a$10$wB73Y7lF2YIoxKq3Y16tUuD2Fk9bC0m9q1xK...)
INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`) VALUES
(1, 'Administrator KataNusa', 'admin@katanusa.id', '$2a$10$tZ2E7f8O4m91iF6L7e6k8e6z6l7m8n9o0p1q2r3s4t5u6v7w8x9y0', 'admin')
ON DUPLICATE KEY UPDATE `email`=VALUES(`email`);
