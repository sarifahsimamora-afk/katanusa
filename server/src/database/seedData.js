import bcrypt from 'bcryptjs';

export const seedLanguages = [
  {
    name: 'Bahasa Lampung',
    code: 'lampung',
    description: 'Bahasa daerah rumpun Austronesia yang dituturkan oleh suku Lampung di Provinsi Lampung, sebagian Sumatera Selatan bagian selatan, dan pesisir barat Selat Sunda.',
    region: 'Provinsi Lampung & Sumatera Selatan',
    is_active: 1
  },
  {
    name: 'Bahasa Sunda',
    code: 'sunda',
    description: 'Bahasa daerah yang dituturkan oleh masyarakat suku Sunda di bagian barat pulau Jawa (Jawa Barat dan Banten).',
    region: 'Jawa Barat & Banten',
    is_active: 0
  },
  {
    name: 'Bahasa Jawa',
    code: 'jawa',
    description: 'Bahasa daerah yang dituturkan oleh penutur suku Jawa di Jawa Tengah, DI Yogyakarta, dan Jawa Timur.',
    region: 'Jawa Tengah, DIY, Jawa Timur',
    is_active: 0
  },
  {
    name: 'Bahasa Batak',
    code: 'batak',
    description: 'Rumpun bahasa yang dituturkan oleh masyarakat Batak di Sumatera Utara.',
    region: 'Sumatera Utara',
    is_active: 0
  },
  {
    name: 'Bahasa Minangkabau',
    code: 'minang',
    description: 'Bahasa daerah yang dituturkan oleh orang Minangkabau di Sumatera Barat dan perantauan nusantara.',
    region: 'Sumatera Barat',
    is_active: 0
  }
];

export const seedDialects = [
  {
    language_code: 'lampung',
    name: 'Dialek A (Api / Pesisir)',
    description: 'Dialek Api umumnya dituturkan oleh masyarakat adat Lampung Saibatin di wilayah pesisir seperti Pesisir Barat, Lampung Barat, Kalianda, Tanggamus, Pesawaran, Ranau, dan Komering.'
  },
  {
    language_code: 'lampung',
    name: 'Dialek O (Nyo / Pepadun)',
    description: 'Dialek Nyo umumnya dituturkan oleh masyarakat adat Lampung Pepadun di daerah pedalaman seperti Kotabumi (Abung), Menggala (Tulang Bawang), Sukadana (Melinting/Labuhan Maringgai), dan Way Kanan.'
  },
  {
    language_code: 'lampung',
    name: 'Umum (Kolektif Kedua Dialek)',
    description: 'Kosakata yang berlaku umum dan saling dipahami dengan baik oleh penutur Dialek Api maupun Dialek Nyo.'
  }
];

export const seedCategories = [
  {
    name: 'Salam dan Sapaan',
    slug: 'salam-sapaan',
    icon: 'Handshake',
    description: 'Ungkapan kehormatan, sapaan kesantunan adat, salam perjumpaan dan perpisahan.'
  },
  {
    name: 'Keluarga & Kekerabatan',
    slug: 'keluarga',
    icon: 'Users',
    description: 'Sebutan silsilah keluarga, panggilan kehormatan kerabat, dan tingkatan tutur adat.'
  },
  {
    name: 'Angka & Bilangan',
    slug: 'angka',
    icon: 'Hash',
    description: 'Bilangan pokok, urutan, jumlah, dan hitungan tradisional.'
  },
  {
    name: 'Makanan dan Minuman',
    slug: 'makanan-minuman',
    icon: 'Utensils',
    description: 'Kuliner tradisional, bahan pangan, bumbu olahan lokal, dan jamuan khas daerah.'
  },
  {
    name: 'Aktivitas Sehari-hari',
    slug: 'aktivitas',
    icon: 'Clock',
    description: 'Waktu, rutinitas dari pagi hingga malam, dan interaksi sosial masyarakat.'
  },
  {
    name: 'Kata Kerja (Verba)',
    slug: 'kata-kerja',
    icon: 'Zap',
    description: 'Aksi, tindakan, pekerjaan, dan proses gerak dalam bahasa daerah.'
  },
  {
    name: 'Kata Sifat (Adjektiva)',
    slug: 'kata-sifat',
    icon: 'Sparkles',
    description: 'Ciri fisik, rasa, watak batin, suasana hati, dan kualitas benda.'
  },
  {
    name: 'Hewan (Fauna)',
    slug: 'hewan',
    icon: 'Bird',
    description: 'Binatang darat, air, burung, dan satwa endemik khas Sumatera.'
  },
  {
    name: 'Alam & Lingkungan',
    slug: 'alam',
    icon: 'Trees',
    description: 'Topografi, sungai (way), laut, cuaca, tumbuhan, dan bentang alam nusantara.'
  },
  {
    name: 'Anggota Tubuh',
    slug: 'anggota-tubuh',
    icon: 'Activity',
    description: 'Bagian-bagian tubuh manusia dari kepala hingga kaki.'
  },
  {
    name: 'Sekolah & Pendidikan',
    slug: 'pendidikan',
    icon: 'GraduationCap',
    description: 'Istilah belajar, aksara, pengetahuan, buku, dan wawasan kearifan.'
  },
  {
    name: 'Perjalanan & Arah',
    slug: 'perjalanan',
    icon: 'Compass',
    description: 'Arah mata angin, sarana transportasi, bepergian, dan tradisi merantau.'
  },
  {
    name: 'Budaya & Tradisi',
    slug: 'budaya-tradisi',
    icon: 'Landmark',
    description: 'Falsafah Piil Pesenggiri, pakaian adat, mahkota Siger, upacara, dan adat istiadat.'
  }
];

export const seedWords = [
  // 1. Salam & Sapaan
  {
    local_word: 'Tabik Pun',
    indonesian_meaning: 'Salam hormat, permisi, atau ucapan selamat datang khas masyarakat Lampung.',
    word_type: 'Partikel / Ungkapan',
    pronunciation: '[ta-bɪk pʊn]',
    example_local: 'Tabik pun nabik sepupun, selamat ghani di gham unyin.',
    example_indonesian: 'Salam hormat dan permohonan izin kepada semua hadirin, selamat hari bagi kita semua.',
    source: 'Kamus Bahasa Lampung-Indonesia, Kantor Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'salam-sapaan',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Ya, Pun',
    indonesian_meaning: 'Iya / salam kembali (jawaban santun dan penuh takzim atas sapaan Tabik Pun).',
    word_type: 'Partikel',
    pronunciation: '[ja: pʊn]',
    example_local: 'Ya pun, tabik pun ku balos.',
    example_indonesian: 'Iya, salam hormat kembali saya sambut.',
    source: 'Tata Krama Adat Tutur Lampung Pepadun & Saibatin',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'salam-sapaan',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Ngeghal',
    indonesian_meaning: 'Nama (penyebutan nama diri dalam Dialek Api).',
    word_type: 'Nomina',
    pronunciation: '[ŋə-ɣal]',
    example_local: 'Sapa ngeghal niku, adik sai wawai?',
    example_indonesian: 'Siapa namamu, adik yang manis?',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'salam-sapaan',
    dialect_name: 'Dialek A (Api / Pesisir)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Gelagh',
    indonesian_meaning: 'Nama (penyebutan nama atau gelar panggilan dalam Dialek Nyo).',
    word_type: 'Nomina',
    pronunciation: '[gə-laɣ]',
    example_local: 'Apo gelagh keduau jeno?',
    example_indonesian: 'Siapa nama kalian berdua tadi?',
    source: 'Kamus Bahasa Lampung - Balai Bahasa Kemendikbud',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'salam-sapaan',
    dialect_name: 'Dialek O (Nyo / Pepadun)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Sikindua',
    indonesian_meaning: 'Saya / hamba (kata ganti orang pertama yang sangat santun dan merendah diri).',
    word_type: 'Pronomina',
    pronunciation: '[si-kɪn-du-a]',
    example_local: 'Sikindua haga kilu tulung rik puskam.',
    example_indonesian: 'Saya bermaksud memohon pertolongan kepada Anda.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'salam-sapaan',
    dialect_name: 'Dialek A (Api / Pesisir)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Nyak',
    indonesian_meaning: 'Aku / saya (kata ganti orang pertama informal atau netral).',
    word_type: 'Pronomina',
    pronunciation: '[ɲak]',
    example_local: 'Nyak haga lapah mit sekula.',
    example_indonesian: 'Saya mau pergi ke sekolah.',
    source: 'Kamus Bahasa Lampung-Indonesia',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'salam-sapaan',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Puskam',
    indonesian_meaning: 'Anda / bapak / ibu (kata ganti orang kedua bentuk santun dan terhormat).',
    word_type: 'Pronomina',
    pronunciation: '[pʊs-kam]',
    example_local: 'Puskam makung mengan ghadik sesibukan?',
    example_indonesian: 'Apakah Anda belum makan setelah berbagai kesibukan?',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'salam-sapaan',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Gham',
    indonesian_meaning: 'Kita (kata ganti orang pertama jamak inklusif, merangkul pembicara dan pendengar).',
    word_type: 'Pronomina',
    pronunciation: '[ɣam]',
    example_local: 'Gham unyin seangkonan di tanoh lada.',
    example_indonesian: 'Kita semua bersaudara di tanah lada (Lampung).',
    source: 'Sastra Tutur Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'salam-sapaan',
    dialect_name: 'Dialek A (Api / Pesisir)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Gham Ramik',
    indonesian_meaning: 'Kita bersama / orang banyak (merujuk pada kebersamaan masyarakat).',
    word_type: 'Nomina',
    pronunciation: '[ɣam ra-mɪk]',
    example_local: 'Gham ramik musyawarah di sesat agung.',
    example_indonesian: 'Kita bersama bermusyawarah di balai adat pertemuan.',
    source: 'Kamus Budaya Lampung',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'salam-sapaan',
    dialect_name: 'Dialek O (Nyo / Pepadun)',
    audio_type: 'synthetic'
  },

  // 2. Makanan & Minuman
  {
    local_word: 'Mengan',
    indonesian_meaning: 'Makan (kata kerja bersantap dalam Dialek Api).',
    word_type: 'Verba',
    pronunciation: '[mə-ŋan]',
    example_local: 'Payu gham mengan seruit pai di lamban.',
    example_indonesian: 'Ayo kita makan seruit dulu di rumah.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'makanan-minuman',
    dialect_name: 'Dialek A (Api / Pesisir)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Mangan',
    indonesian_meaning: 'Makan (kata kerja bersantap dalam Dialek Nyo).',
    word_type: 'Verba',
    pronunciation: '[ma-ŋan]',
    example_local: 'Lapah gham mangan bareng-bareng.',
    example_indonesian: 'Ayo kita makan bersama-sama.',
    source: 'Kamus Bahasa Lampung Kemendikbud',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'makanan-minuman',
    dialect_name: 'Dialek O (Nyo / Pepadun)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Nginum',
    indonesian_meaning: 'Minum (meminum air atau minuman penyegar).',
    word_type: 'Verba',
    pronunciation: '[ŋi-nʊm]',
    example_local: 'Dang lupa nginum way taboh sai tisadiako.',
    example_indonesian: 'Jangan lupa minum air yang sudah disediakan.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'makanan-minuman',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Seruit',
    indonesian_meaning: 'Makanan khas tradisional Lampung berupa olahan ikan bakar/goreng dicampur sambal terasi, tempoyak durian, dan perasan jeruk mangga kuweni.',
    word_type: 'Nomina',
    pronunciation: '[sə-ru-ɪt]',
    example_local: 'Nyeruit jeno nambahi rasa gotong royong jama sanak saudara.',
    example_indonesian: 'Makan seruit bersama tadi mempererat rasa persaudaraan dengan kerabat.',
    source: 'Ensiklopedi Kuliner Nusantara - Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'makanan-minuman',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Gulai Taboh',
    indonesian_meaning: 'Gulai kuah santan kental khas Lampung berisi ikan laut asap/tongkol atau kacang merah dan rebung.',
    word_type: 'Nomina',
    pronunciation: '[gu-laj ta-bɔh]',
    example_local: 'Ina nyani gulai taboh iwa tuhuk ghani sija.',
    example_indonesian: 'Ibu memasak gulai taboh ikan marlin hari ini.',
    source: 'Dokumentasi Warisan Budaya Takbenda Kemendikbud',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'makanan-minuman',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Tempoyak',
    indonesian_meaning: 'Fermentasi buah durian yang digunakan sebagai bumbu masak atau sambal khas Lampung dan Melayu.',
    word_type: 'Nomina',
    pronunciation: '[təm-pɔ-jak]',
    example_local: 'Sambol tempoyak rasani masom manis mangi.',
    example_indonesian: 'Sambal tempoyak rasanya asam manis sedap.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'makanan-minuman',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Engkak',
    indonesian_meaning: 'Kue lapis ketan panggang manis tradisional khas Lampung yang disajikan pada hari raya atau perayaan adat.',
    word_type: 'Nomina',
    pronunciation: '[əŋ-kak]',
    example_local: 'Kue engkak ketan manuk tikanik pas ghani balak.',
    example_indonesian: 'Kue lapis engkak ketan disantap saat perayaan hari besar.',
    source: 'Tradisi Kuliner Adat Lampung',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'makanan-minuman',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },

  // 3. Budaya & Tradisi
  {
    local_word: 'Piil Pesenggiri',
    indonesian_meaning: 'Falsafah moral dan kehormatan hidup masyarakat adat Lampung yang menjunjung tinggi martabat, harga diri, dan budi pekerti luhur.',
    word_type: 'Nomina / Filosofi',
    pronunciation: '[pi-ʔɪl pə-səŋ-gi-ri]',
    example_local: 'Piil pesenggiri jadi pegangan budi pekerti hulun Lampung.',
    example_indonesian: 'Piil pesenggiri menjadi pegangan budi pekerti orang Lampung.',
    source: 'Kitab Kuntara Raja Niti & Lembaga Adat Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'budaya-tradisi',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Nemui Nyimah',
    indonesian_meaning: 'Salah satu pilar Piil Pesenggiri: sikap santun, ramah tamah, murah hati serta suka menjamu dan mempererat silaturahmi.',
    word_type: 'Nomina / Nilai Adat',
    pronunciation: '[nə-muj ɲi-mah]',
    example_local: 'Adat nemui nyimah ngajarko gham ramah jama tamu.',
    example_indonesian: 'Adat nemui nyimah mengajarkan kita ramah kepada setiap tamu yang berkunjung.',
    source: 'Falsafah Hidup Ulun Lampung, Kantor Bahasa Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'budaya-tradisi',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Nengah Nyappur',
    indonesian_meaning: 'Pilar Piil Pesenggiri: sikap gemar bergaul, luwes bermasyarakat, toleran, dan membuka diri terhadap kemajuan.',
    word_type: 'Nomina / Nilai Adat',
    pronunciation: '[nə-ŋah ɲap-pʊr]',
    example_local: 'Sanak muli meghanai musti nengah nyappur di lingkungan balak.',
    example_indonesian: 'Pemuda-pemudi harus luwes bergaul dan berwawasan luas di lingkungan masyarakat.',
    source: 'Kajian Nilai Budaya Tradisional Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'budaya-tradisi',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Sakai Sambayan',
    indonesian_meaning: 'Pilar Piil Pesenggiri: semangat gotong royong, tolong-menolong, dan saling membantu tanpa pamrih antarwarga.',
    word_type: 'Nomina / Nilai Adat',
    pronunciation: '[sa-kaj sam-ba-jan]',
    example_local: 'Masyarakat ngelakuko sakai sambayan pas nayuh adat.',
    example_indonesian: 'Masyarakat bergotong royong membantu saat ada hajatan upacara adat.',
    source: 'Balai Pelestarian Nilai Budaya',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'budaya-tradisi',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Juluk Adek',
    indonesian_meaning: 'Pilar Piil Pesenggiri: tata cara pemberian gelar kehormatan adat bagi seseorang setelah membina rumah tangga.',
    word_type: 'Nomina / Gelar Adat',
    pronunciation: '[dʒu-lʊk a-dək]',
    example_local: 'Gelar juluk adek dilewako pas begawi adat.',
    example_indonesian: 'Pemberian gelar kehormatan diresmikan pada musyawarah pesta adat begawi.',
    source: 'Lembaga Adat Megow Pak & Saibatin',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'budaya-tradisi',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Siger',
    indonesian_meaning: 'Mahkota kehormatan pengantin wanita suku Lampung berbentuk segitiga bercabang lekuk 7 atau 9 yang menjadi simbol keagungan bumi Lampung.',
    word_type: 'Nomina',
    pronunciation: '[si-gər]',
    example_local: 'Muli Lampung ngemakay siger warna mas sai helau nihan.',
    example_indonesian: 'Gadis Lampung mengenakan mahkota siger warna keemasan yang sangat indah.',
    source: 'Museum Ruwa Jurai Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'budaya-tradisi',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Begawi',
    indonesian_meaning: 'Upacara perayaan adat besar masyarakat Lampung Pepadun dalam rangka pengangkatan gelar atau perkawinan agung.',
    word_type: 'Nomina',
    pronunciation: '[bə-ga-wi]',
    example_local: 'Tiang sesat dibenahi guna begawi cakak pepadun.',
    example_indonesian: 'Balai adat dipersiapkan guna upacara begawi penaikan tahta pepadun.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'budaya-tradisi',
    dialect_name: 'Dialek O (Nyo / Pepadun)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Nayuh',
    indonesian_meaning: 'Pesta perhelatan atau kenduri adat pada masyarakat Lampung Saibatin di wilayah pesisir.',
    word_type: 'Nomina',
    pronunciation: '[na-jʊh]',
    example_local: 'Rani minggu tiyan ngadako nayuh pernikahan sanak bakas.',
    example_indonesian: 'Hari minggu mereka mengadakan kenduri adat pernikahan putra mereka.',
    source: 'Adat Istiadat Saibatin Pesisir',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'budaya-tradisi',
    dialect_name: 'Dialek A (Api / Pesisir)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Tapis',
    indonesian_meaning: 'Kain tenun tradisional khas Lampung berbahan benang kapas dengan sulaman motif benang emas bermakna filosofis tinggi.',
    word_type: 'Nomina',
    pronunciation: '[ta-pɪs]',
    example_local: 'Kain tapis Lampung diakui dunio sabagai warisan budaya agung.',
    example_indonesian: 'Kain tapis Lampung diakui dunia sebagai warisan budaya adiluhung.',
    source: 'Dekranasda & Balai Bahasa Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'budaya-tradisi',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },

  // 4. Keluarga & Kekerabatan
  {
    local_word: 'Ubay',
    indonesian_meaning: 'Ibu (panggilan kasih sayang kepada ibu kandung dalam Dialek Api).',
    word_type: 'Nomina',
    pronunciation: '[u-baj]',
    example_local: 'Ubay nyani tapis benang mas di serambi lamban.',
    example_indonesian: 'Ibu menenun tapis benang emas di serambi rumah.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'keluarga',
    dialect_name: 'Dialek A (Api / Pesisir)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Indok',
    indonesian_meaning: 'Ibu (sebutan ibu kandung dalam Dialek Nyo).',
    word_type: 'Nomina',
    pronunciation: '[ɪn-dɔk]',
    example_local: 'Indok ngajak sanak lapah mit sesat agung.',
    example_indonesian: 'Ibu mengajak anak pergi ke balai adat agung.',
    source: 'Kamus Bahasa Lampung Pepadun',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'keluarga',
    dialect_name: 'Dialek O (Nyo / Pepadun)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Bak',
    indonesian_meaning: 'Ayah / bapak (panggilan untuk ayah dalam keluarga Lampung).',
    word_type: 'Nomina',
    pronunciation: '[bak]',
    example_local: 'Bak mulang jak huma nanggung padi.',
    example_indonesian: 'Ayah pulang dari ladang memikul padi.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'keluarga',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Kiyai',
    indonesian_meaning: 'Kakak laki-laki (sebutan penghormatan kepada saudara laki-laki yang lebih tua).',
    word_type: 'Nomina',
    pronunciation: '[ki-ja-i]',
    example_local: 'Kiyai nutu lada di pelataran.',
    example_indonesian: 'Kakak menumbuk lada hitam di pelataran rumah.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'keluarga',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Wo',
    indonesian_meaning: 'Kakak perempuan (sebutan untuk saudara perempuan yang lebih tua).',
    word_type: 'Nomina',
    pronunciation: '[wɔ]',
    example_local: 'Wo ngajari adik maca aksara Lampung.',
    example_indonesian: 'Kakak perempuan mengajari adik membaca aksara Lampung.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'keluarga',
    dialect_name: 'Dialek A (Api / Pesisir)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Muli',
    indonesian_meaning: 'Gadis / pemudi / anak perempuan yang belum menikah.',
    word_type: 'Nomina',
    pronunciation: '[mu-li]',
    example_local: 'Muli-muli tampil helau nari tari sembah.',
    example_indonesian: 'Gadis-gadis tampil jelita membawakan tari sembah penyambutan.',
    source: 'Kamus Bahasa Lampung-Indonesia',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'keluarga',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Meghanai',
    indonesian_meaning: 'Bujang / pemuda / pria yang belum menikah.',
    word_type: 'Nomina',
    pronunciation: '[mə-ɣa-naj]',
    example_local: 'Meghanai Lampung bersatu padu bangun tiuh.',
    example_indonesian: 'Pemuda Lampung bersatu padu membangun kampung halaman.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'keluarga',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },

  // 5. Angka & Bilangan
  {
    local_word: 'Sai',
    indonesian_meaning: 'Satu (angka 1).',
    word_type: 'Numeralia',
    pronunciation: '[saj]',
    example_local: 'Sai tanoh, sai cita, sai bumi gham.',
    example_indonesian: 'Satu tanah air, satu cita, satu bumi kita.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'angka',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Ghua',
    indonesian_meaning: 'Dua (angka 2 dalam Dialek Api).',
    word_type: 'Numeralia',
    pronunciation: '[ɣu-wa]',
    example_local: 'Ghua jurai bersatu di Provinsi Lampung.',
    example_indonesian: 'Dua jurai adat bersatu di Provinsi Lampung.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'angka',
    dialect_name: 'Dialek A (Api / Pesisir)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Rwo',
    indonesian_meaning: 'Dua (angka 2 dalam Dialek Nyo).',
    word_type: 'Numeralia',
    pronunciation: '[r-wɔ]',
    example_local: 'Rwo jurai pepadun rik saibatin.',
    example_indonesian: 'Dua jurai pepadun dan saibatin.',
    source: 'Kamus Dialek Pepadun Kemendikbud',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'angka',
    dialect_name: 'Dialek O (Nyo / Pepadun)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Telo',
    indonesian_meaning: 'Tiga (angka 3).',
    word_type: 'Numeralia',
    pronunciation: '[tə-lɔ]',
    example_local: 'Telo ekok manuk balak di kurungan.',
    example_indonesian: 'Tiga ekor ayam besar di kurungan.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'angka',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Pak',
    indonesian_meaning: 'Empat (angka 4).',
    word_type: 'Numeralia',
    pronunciation: '[paʔ]',
    example_local: 'Megow Pak Tulang Bawang ngelambangko pak suku.',
    example_indonesian: 'Megow Pak Tulang Bawang melambangkan empat marga pokok.',
    source: 'Sejarah Marga Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'angka',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Lima',
    indonesian_meaning: 'Lima (angka 5).',
    word_type: 'Numeralia',
    pronunciation: '[li-ma]',
    example_local: 'Lima jari di culu kanan gham.',
    example_indonesian: 'Lima jari di tangan kanan kita.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'angka',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Enom',
    indonesian_meaning: 'Enam (angka 6).',
    word_type: 'Numeralia',
    pronunciation: '[ə-nɔm]',
    example_local: 'Enom lamban di barisan rang.',
    example_indonesian: 'Enam rumah di barisan pinggir jalan.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'angka',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Pitu',
    indonesian_meaning: 'Tujuh (angka 7).',
    word_type: 'Numeralia',
    pronunciation: '[pi-tu]',
    example_local: 'Siger saibatin ngemik pitu pucuk lekukan.',
    example_indonesian: 'Mahkota siger saibatin memiliki tujuh lekukan mahkota.',
    source: 'Ragam Hias Budaya Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'angka',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Walu',
    indonesian_meaning: 'Delapan (angka 8).',
    word_type: 'Numeralia',
    pronunciation: '[wa-lu]',
    example_local: 'Walu karung cengkeh dipetik jak kebon.',
    example_indonesian: 'Delapan karung cengkeh dipetik dari kebun.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'angka',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Siwa',
    indonesian_meaning: 'Sembilan (angka 9).',
    word_type: 'Numeralia',
    pronunciation: '[si-wa]',
    example_local: 'Siger pepadun ngemik siwa pucuk lekuk melambangko siwa marga.',
    example_indonesian: 'Mahkota siger pepadun memiliki sembilan lekuk melambangkan sembilan marga.',
    source: 'Ragam Hias Budaya Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'angka',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Puluh',
    indonesian_meaning: 'Sepuluh / puluhan.',
    word_type: 'Numeralia',
    pronunciation: '[pu-lʊh]',
    example_local: 'Sapuluh batil beras disiapko unyin.',
    example_indonesian: 'Sepuluh bakul beras disiapkan semuanya.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'angka',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },

  // 6. Kata Sifat (Adjektiva)
  {
    local_word: 'Helau',
    indonesian_meaning: 'Indah / bagus / elok / cantik (Dialek Api).',
    word_type: 'Adjektiva',
    pronunciation: '[hə-law]',
    example_local: 'Pemandangan di Way Kambas helau nihan.',
    example_indonesian: 'Pemandangan di Way Kambas indah sekali.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'kata-sifat',
    dialect_name: 'Dialek A (Api / Pesisir)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Wawai',
    indonesian_meaning: 'Indah / bagus / baik / cantik (Dialek Nyo).',
    word_type: 'Adjektiva',
    pronunciation: '[wa-waj]',
    example_local: 'Wawai nihan perilaku sanak sai hormat jama ulun tuhani.',
    example_indonesian: 'Bagus sekali budi pekerti anak yang hormat kepada orang tuanya.',
    source: 'Kamus Dialek Pepadun Kemendikbud',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'kata-sifat',
    dialect_name: 'Dialek O (Nyo / Pepadun)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Balak',
    indonesian_meaning: 'Besar / agung.',
    word_type: 'Adjektiva',
    pronunciation: '[ba-lak]',
    example_local: 'Gham ngadopi tantangan balak jama kebersamaan.',
    example_indonesian: 'Kita menghadapi tantangan besar dengan kebersamaan.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'kata-sifat',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Sanak',
    indonesian_meaning: 'Kecil / kanak-kanak / anak-anak.',
    word_type: 'Nomina / Adjektiva',
    pronunciation: '[sa-nak]',
    example_local: 'Sanak-sanak cawa gembira pas main layangan.',
    example_indonesian: 'Anak-anak bersorak gembira saat bermain layang-layang.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'kata-sifat',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Lamon',
    indonesian_meaning: 'Banyak (jumlah melimpah dalam Dialek Api).',
    word_type: 'Adjektiva',
    pronunciation: '[la-mɔn]',
    example_local: 'Lamon batang lada di huma pak bupati.',
    example_indonesian: 'Banyak pohon lada di perkebunan pak bupati.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'kata-sifat',
    dialect_name: 'Dialek A (Api / Pesisir)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Lamen',
    indonesian_meaning: 'Banyak (jumlah melimpah dalam Dialek Nyo).',
    word_type: 'Adjektiva',
    pronunciation: '[la-mən]',
    example_local: 'Lamen iwa dipancing di danau Ranau.',
    example_indonesian: 'Banyak ikan dipancing di danau Ranau.',
    source: 'Kamus Bahasa Lampung Pepadun',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'kata-sifat',
    dialect_name: 'Dialek O (Nyo / Pepadun)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Neghak',
    indonesian_meaning: 'Terang / jernih / bercahaya benderang.',
    word_type: 'Adjektiva',
    pronunciation: '[nə-ɣak]',
    example_local: 'Bulan purnomo neghak di langit tiuh.',
    example_indonesian: 'Bulan purnama terang benderang di langit perkampungan.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'kata-sifat',
    dialect_name: 'Dialek A (Api / Pesisir)',
    audio_type: 'synthetic'
  },

  // 7. Alam & Lingkungan
  {
    local_word: 'Way',
    indonesian_meaning: 'Air / sungai (sering dipakai sebagai penamaan geografis di Lampung seperti Way Kanan, Way Seputih).',
    word_type: 'Nomina',
    pronunciation: '[waj]',
    example_local: 'Way Sekampung ngalir deres ngaliwati sawah-sawah.',
    example_indonesian: 'Sungai Way Sekampung mengalir deras melintasi area persawahan.',
    source: 'Toponimi & Bahasa Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'alam',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Pematang',
    indonesian_meaning: 'Bukit / dataran tinggi / perbukitan (seperti Pematang Siwah).',
    word_type: 'Nomina',
    pronunciation: '[pə-ma-taŋ]',
    example_local: 'Pematang hijau kebon kopi membentang luas.',
    example_indonesian: 'Bukit hijau perkebunan kopi terbentang luas.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'alam',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Tanoh',
    indonesian_meaning: 'Tanah / bumi / daerah kelahiran.',
    word_type: 'Nomina',
    pronunciation: '[ta-nɔh]',
    example_local: 'Tanoh Lada lambang kejayaan gham lamban leluhur.',
    example_indonesian: 'Tanah Lada lambang kejayaan kita di rumah pusaka leluhur.',
    source: 'Puisi Tradisional Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'alam',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Huma',
    indonesian_meaning: 'Ladang / kebun pertanian dataran tinggi.',
    word_type: 'Nomina',
    pronunciation: '[hu-ma]',
    example_local: 'Tiyan bekeja rajin di huma tanom kopi rik damar.',
    example_indonesian: 'Mereka bekerja tekun di ladang menanam kopi dan damar mata kucing.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'alam',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },

  // 8. Anggota Tubuh
  {
    local_word: 'Culu',
    indonesian_meaning: 'Tangan (anggota tubuh tangan dalam Dialek Api).',
    word_type: 'Nomina',
    pronunciation: '[tʃu-lu]',
    example_local: 'Basuh culu pai semakkung mengan.',
    example_indonesian: 'Cuci tangan dulu sebelum menyantap hidangan.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'anggota-tubuh',
    dialect_name: 'Dialek A (Api / Pesisir)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Pungou',
    indonesian_meaning: 'Tangan (anggota tubuh tangan dalam Dialek Nyo).',
    word_type: 'Nomina',
    pronunciation: '[pu-ŋɔw]',
    example_local: 'Kekat pungou semakkung gham bedoa.',
    example_indonesian: 'Tengadahkan tangan sebelum kita memanjatkan doa.',
    source: 'Kamus Bahasa Lampung Pepadun',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'anggota-tubuh',
    dialect_name: 'Dialek O (Nyo / Pepadun)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Cukut',
    indonesian_meaning: 'Kaki (anggota gerak kaki).',
    word_type: 'Nomina',
    pronunciation: '[tʃu-kʊt]',
    example_local: 'Cukutni pegel abis lapah jauh jak huma.',
    example_indonesian: 'Kakinya terasa pegal setelah berjalan jauh dari ladang.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'anggota-tubuh',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Hulu',
    indonesian_meaning: 'Kepala (bagian kepala manusia).',
    word_type: 'Nomina',
    pronunciation: '[hu-lu]',
    example_local: 'Siger dipasang di hulu muli Lampung.',
    example_indonesian: 'Mahkota siger diletakkan di kepala gadis Lampung.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'anggota-tubuh',
    dialect_name: 'Dialek A (Api / Pesisir)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Ulu',
    indonesian_meaning: 'Kepala (dalam Dialek Nyo).',
    word_type: 'Nomina',
    pronunciation: '[u-lu]',
    example_local: 'Ulu terasa enteng sesudah istirahat.',
    example_indonesian: 'Kepala terasa ringan sesudah istirahat sejenak.',
    source: 'Kamus Pepadun',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'anggota-tubuh',
    dialect_name: 'Dialek O (Nyo / Pepadun)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Mata',
    indonesian_meaning: 'Mata (indera penglihatan).',
    word_type: 'Nomina',
    pronunciation: '[ma-ta]',
    example_local: 'Mata neghak nyinuk keindahan alam Lampung.',
    example_indonesian: 'Mata jernih memandang keelokan alam Lampung.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'anggota-tubuh',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },

  // 9. Hewan (Fauna)
  {
    local_word: 'Gajah',
    indonesian_meaning: 'Gajah Sumatera (hewan ikonik di Taman Nasional Way Kambas).',
    word_type: 'Nomina',
    pronunciation: '[ga-dʒah]',
    example_local: 'Gajah Way Kambas dilindungi kelestarianni.',
    example_indonesian: 'Gajah Way Kambas dijaga dan dilindungi kelestariannya.',
    source: 'Buku Flora & Fauna Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'hewan',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Badak',
    indonesian_meaning: 'Badak Sumatera (satwa langka bercula dua di Suaka Rhino Way Kambas).',
    word_type: 'Nomina',
    pronunciation: '[ba-dak]',
    example_local: 'Badak sumatera hidup lestari di hutan lindung.',
    example_indonesian: 'Badak sumatera hidup lestari di suaka hutan lindung.',
    source: 'Balai Bahasa & BKSDA Lampung',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'hewan',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Manuk',
    indonesian_meaning: 'Ayam atau burung (dalam percakapan sehari-hari).',
    word_type: 'Nomina',
    pronunciation: '[ma-nʊk]',
    example_local: 'Manuk berkokok di rani tukuk ngajak bangun.',
    example_indonesian: 'Ayam berkokok di pagi buta mengajak bangun.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'hewan',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Iwa',
    indonesian_meaning: 'Ikan (hewan air tawar atau laut).',
    word_type: 'Nomina',
    pronunciation: '[i-wa]',
    example_local: 'Iwa tuhuk dibakar nyanyi lauk seruit sedap.',
    example_indonesian: 'Ikan marlin dibakar dibuat lauk seruit sedap.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'hewan',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },

  // 10. Perjalanan & Arah
  {
    local_word: 'Lapah',
    indonesian_meaning: 'Berjalan / pergi / ayo melangkah.',
    word_type: 'Verba',
    pronunciation: '[la-pah]',
    example_local: 'Lapah gham bareng-bareng nyepok ilmu.',
    example_indonesian: 'Ayo kita melangkah bersama-sama menuntut ilmu.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'perjalanan',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Mulang',
    indonesian_meaning: 'Pulang / kembali ke kampung asal.',
    word_type: 'Verba',
    pronunciation: '[mu-laŋ]',
    example_local: 'Ghadik bekeja di rantau, inya mulang mit tiuh.',
    example_indonesian: 'Selesai merantau bekerja, ia pulang ke kampung halamannya.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'perjalanan',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Lamban',
    indonesian_meaning: 'Rumah / kediaman (Dialek Api).',
    word_type: 'Nomina',
    pronunciation: '[lam-ban]',
    example_local: 'Lamban panggung kayu khas pesisir Krui tegak megah.',
    example_indonesian: 'Rumah panggung kayu khas pesisir Krui berdiri tegak dan megah.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'perjalanan',
    dialect_name: 'Dialek A (Api / Pesisir)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Nuwo',
    indonesian_meaning: 'Rumah / kediaman keluarga (Dialek Nyo).',
    word_type: 'Nomina',
    pronunciation: '[nu-wɔ]',
    example_local: 'Nuwo sesat adalah balai adat pepadun sai balak.',
    example_indonesian: 'Nuwo sesat adalah balai adat pepadun yang besar.',
    source: 'Kamus Bahasa Lampung Pepadun',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'perjalanan',
    dialect_name: 'Dialek O (Nyo / Pepadun)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Tiuh',
    indonesian_meaning: 'Desa / perkampungan tradisional masyarakat Lampung.',
    word_type: 'Nomina',
    pronunciation: '[ti-ʔʊh]',
    example_local: 'Tiuh gham tenang damai penuh kekeluargaan.',
    example_indonesian: 'Perkampungan kita tenang damai penuh kekeluargaan.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'perjalanan',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },

  // 11. Aktivitas Sehari-hari
  {
    local_word: 'Tukuk',
    indonesian_meaning: 'Pagi hari / fajar (Dialek Api).',
    word_type: 'Nomina / Waktu',
    pronunciation: '[tu-kʊk]',
    example_local: 'Di tukuk ghani hawa sesegeran menusuk sukma.',
    example_indonesian: 'Di pagi hari udara segar meresap ke dalam jiwa.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'aktivitas',
    dialect_name: 'Dialek A (Api / Pesisir)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Belingi',
    indonesian_meaning: 'Malam hari (Dialek Api).',
    word_type: 'Nomina / Waktu',
    pronunciation: '[bə-li-ŋi]',
    example_local: 'Pas belingi rani tiyan kumpul cerita di teras.',
    example_indonesian: 'Saat malam hari mereka berkumpul bercerita di teras.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'aktivitas',
    dialect_name: 'Dialek A (Api / Pesisir)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Bengi',
    indonesian_meaning: 'Malam hari (Dialek Nyo).',
    word_type: 'Nomina / Waktu',
    pronunciation: '[bə-ŋi]',
    example_local: 'Bengi jeno tiyan musyawarah bareng pun.',
    example_indonesian: 'Malam tadi mereka bermusyawarah bersama tuan adat.',
    source: 'Kamus Pepadun Kemendikbud',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'aktivitas',
    dialect_name: 'Dialek O (Nyo / Pepadun)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Tundun',
    indonesian_meaning: 'Tidur / beristirahat (Dialek Api).',
    word_type: 'Verba',
    pronunciation: '[tʊn-dʊn]',
    example_local: 'Dang tundun kemalaman meghanai!',
    example_indonesian: 'Jangan tidur larut malam wahai pemuda!',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'aktivitas',
    dialect_name: 'Dialek A (Api / Pesisir)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Pedem',
    indonesian_meaning: 'Tidur / lelap berbaring (Dialek Nyo).',
    word_type: 'Verba',
    pronunciation: '[pə-dəm]',
    example_local: 'Sanak halus ghadik pedem lelap.',
    example_indonesian: 'Bayi kecil sudah tertidur dengan lelap.',
    source: 'Kamus Dialek Pepadun Kemendikbud',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'aktivitas',
    dialect_name: 'Dialek O (Nyo / Pepadun)',
    audio_type: 'synthetic'
  },

  // 12. Sekolah & Pendidikan
  {
    local_word: 'Nulis',
    indonesian_meaning: 'Menulis (menuangkan aksara atau tulisan).',
    word_type: 'Verba',
    pronunciation: '[nu-lɪs]',
    example_local: 'Sanak sekula nulis Had Lampung KaGaNga di papan.',
    example_indonesian: 'Murid sekolah menulis Aksara Lampung KaGaNga di papan tulis.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'pendidikan',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Maca',
    indonesian_meaning: 'Membaca (Dialek Api).',
    word_type: 'Verba',
    pronunciation: '[ma-tʃa]',
    example_local: 'Maca buku ngembangko pemikiran generasi muda.',
    example_indonesian: 'Membaca buku mengembangkan daya pikir generasi muda.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'pendidikan',
    dialect_name: 'Dialek A (Api / Pesisir)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Maco',
    indonesian_meaning: 'Membaca (Dialek Nyo).',
    word_type: 'Verba',
    pronunciation: '[ma-tʃɔ]',
    example_local: 'Maco sastra tutur leluhur Lampung.',
    example_indonesian: 'Membaca karya sastra tutur leluhur Lampung.',
    source: 'Kamus Pepadun',
    verification_status: 'verified',
    is_popular: 0,
    category_slug: 'pendidikan',
    dialect_name: 'Dialek O (Nyo / Pepadun)',
    audio_type: 'synthetic'
  },
  {
    local_word: 'Pandai',
    indonesian_meaning: 'Bisa / mengerti / pandai / mengetahui.',
    word_type: 'Adjektiva / Verba',
    pronunciation: '[pan-daj]',
    example_local: 'Nyak pandai cawa Lampung setitik-titik.',
    example_indonesian: 'Saya bisa berbicara bahasa Lampung sedikit-sedikit.',
    source: 'Balai Bahasa Provinsi Lampung',
    verification_status: 'verified',
    is_popular: 1,
    category_slug: 'pendidikan',
    dialect_name: 'Umum (Kolektif Kedua Dialek)',
    audio_type: 'synthetic'
  },

  // Sample with Draft & Review status to satisfy multi-status requirements
  {
    local_word: 'Semanda',
    indonesian_meaning: 'Bentuk sistem perkawinan adat di mana mempelai pria menetap di keluarga mempelai wanita (matrilokal).',
    word_type: 'Nomina / Istilah Adat',
    pronunciation: '[sə-man-da]',
    example_local: 'Adat semanda diakui di sebagian marga Saibatin.',
    example_indonesian: 'Adat semanda diakui di sebagian marga adat Saibatin.',
    source: 'Catatan Lapangan Peneliti Budaya Unila',
    verification_status: 'review',
    is_popular: 0,
    category_slug: 'budaya-tradisi',
    dialect_name: 'Dialek A (Api / Pesisir)',
    audio_type: 'none'
  },
  {
    local_word: 'Cakak Pepadun',
    indonesian_meaning: 'Upacara penaikan tahta adat kehormatan tertinggi pada masyarakat adat Pepadun.',
    word_type: 'Nomina / Ritual Adat',
    pronunciation: '[tʃa-kak pə-pa-dʊn]',
    example_local: 'Prosesi cakak pepadun dipimpin para penyimbang adat.',
    example_indonesian: 'Prosesi penaikan tahta pepadun dipimpin oleh para pemuka adat.',
    source: 'Dokumentasi Adat Pepadun Lampung Utara',
    verification_status: 'review',
    is_popular: 0,
    category_slug: 'budaya-tradisi',
    dialect_name: 'Dialek O (Nyo / Pepadun)',
    audio_type: 'none'
  },
  {
    local_word: 'Nyani',
    indonesian_meaning: 'Membuat / membikin / mengerjakan sesuatu.',
    word_type: 'Verba',
    pronunciation: '[ɲa-ni]',
    example_local: 'Ina nyani gulai iwa sedap nihan.',
    example_indonesian: 'Ibu membuat masakan gulai ikan yang sedap sekali.',
    source: 'Catatan Penutur Komunitas',
    verification_status: 'draft',
    is_popular: 0,
    category_slug: 'kata-kerja',
    dialect_name: 'Dialek A (Api / Pesisir)',
    audio_type: 'none'
  }
];

export const seedCultureArticles = [
  {
    title: 'Mengenal Bahasa Lampung: Kekayaan Dwidialek Api dan Nyo',
    slug: 'mengenal-bahasa-lampung-dialek-api-dan-nyo',
    category: 'Sejarah & Dialektologi',
    summary: 'Bahasa Lampung merupakan bahasa daerah yang unik dengan dua dialek utama yang merefleksikan keberagaman lanskap adat pesisir (Saibatin) dan pedalaman (Pepadun).',
    content: `### Keberagaman Bahasa Lampung

Bahasa Lampung (dikenal sebagai *Cawa Lampung*) adalah salah satu cabang dalam rumpun bahasa Austronesia yang memiliki penutur asli di wilayah Provinsi Lampung, sebagian pesisir barat Selat Sunda, dan perbatasan Sumatera Selatan bagian selatan.

Secara tipologi dialektologi, bahasa Lampung terbagi menjadi dua dialek besar:
1. **Dialek A (Dialek Api)**: Dituturkan oleh masyarakat adat pesisir atau **Lampung Saibatin**. Ciri fonologis utamanya menggunakan vokal /a/ terbuka pada akhir kata, seperti *mengan* (makan), *helau* (indah/bagus), dan *lamban* (rumah). Dialek ini tersebar di Lampung Barat, Pesisir Barat, Tanggamus, Pesawaran, Lampung Selatan (Kalianda), Ranau, dan Komering.
2. **Dialek O (Dialek Nyo)**: Dituturkan oleh masyarakat adat pedalaman atau **Lampung Pepadun**. Karakteristik fonologisnya sering menggunakan vokal /o/ atau /e/ pepet pada akhir kata, seperti *mangan* / *maken*, *wawai* (bagus), dan *nuwo* (rumah). Dialek ini banyak digunakan di Tulang Bawang, Menggala, Lampung Utara (Kotabumi), Way Kanan, dan Lampung Timur (Sukadana).

Meskipun memiliki perbedaan kosakata dan intonasi khas, kedua dialek ini memiliki struktur gramatika yang selaras dan saling memperkaya khazanah kebudayaan Nusantara. Prinsip kerukunan ini dirangkum dalam semboyan provinsi: **Sai Bumi Ruwa Jurai** — Satu Bumi Dua Jurai Adat.`,
    reference: 'Kantor Bahasa Provinsi Lampung & Balai Pelestarian Nilai Budaya Kemendikbud'
  },
  {
    title: 'Aksara Lampung: Had Lampung (Ka-Ga-Nga) dan Cara Menuliskannya',
    slug: 'aksara-lampung-had-lampung-kaganga',
    category: 'Aksara & Ortografi Tradisional',
    summary: 'Mengenal 20 Kelabai Surat (huruf induk) dan anak surat (tanda vokalisasi) dalam tradisi tulis Had Lampung yang telah berusia ratusan tahun.',
    content: `### Warisan Tulis Had Lampung

Aksara Lampung, secara tradisional disebut **Had Lampung**, adalah aksara jenis abugida turunan aksara Pallawa/Brahmi yang berkembang di wilayah Sumatera bagian selatan. Aksara ini serumpun dengan aksara Kaganga (Rejang, Rencong, dan Incung).

Secara tradisional, naskah kuno aksara Lampung ditulis di atas kulit kayu (*pohon terap/dalung*), bilah bambu, atau tanduk kerbau, mendokumentasikan hukum adat, pengobatan tradisional, silsilah keluarga, dan sastra tutur.

#### Struktur Aksara:
1. **Kelabai Surat (20 Huruf Induk)**:
Setiap huruf induk memiliki vokal inheren /a/:
- Ka, Ga, Nga
- Pa, Ba, Ma
- Ta, Da, Na
- Ca, Ja, Nya
- Ya, A, La
- Ra, Sa, Wa, Ha, Gha

2. **Anak Surat (Tanda Vokalisasi)**:
Anak surat diletakkan di atas, di bawah, atau di samping huruf induk untuk mengubah bunyi vokal, mematikan konsonan, atau menambahkan bunyi sengau:
- *Bicek* (tanda vokal e pepet /ə/)
- *Ulan* (tanda vokal i)
- *Bitan* (tanda vokal u)
- *Tekelubang* (tanda sengau /ng/)
- *Rejenjang* (tanda bunyi /r/)
- *Tanda Nengen* (tanda bunuh/tanda pangku untuk konsonan mati)

Melestarikan aksara ini dalam ruang digital adalah kunci menjaga jembatan antara manuskrip masa lalu dan pemahaman generasi muda masa kini.`,
    reference: 'Dinas Pendidikan dan Kebudayaan Provinsi Lampung'
  },
  {
    title: 'Falsafah Hidup Piil Pesenggiri: Pilar Karakter Adiluhung',
    slug: 'falsafah-hidup-piil-pesenggiri',
    category: 'Falsafah & Nilai Moral',
    summary: 'Falsafah moral masyarakat adat Lampung yang mengatur etika kehormatan, budi pekerti luhur, keramahtamahan, dan gotong royong.',
    content: `### Piil Pesenggiri: Jati Diri Ulun Lampung

Dalam falsafah hidup masyarakat adat Lampung, **Piil Pesenggiri** adalah sendi moral yang menjadi pedoman perilaku tertinggi. Secara terminologis, *Piil* bermakna tabiat, martabat, atau harga diri, sedangkan *Pesenggiri* bermakna pantang menyerah dan teguh mempertahankan kehormatan keluarga dan marga.

Piil Pesenggiri ditopang oleh empat pilar perilaku utama:

1. **Nemui Nyimah**:
Sikap ramah tamah, sopan santun, gemar menjamu dan menghormati tamu. *Nemui* berarti bertamu atau menerima kunjungan dengan tangan terbuka, dan *Nyimah* berarti murah hati dan tulus dalam memberikan hidangan atau pertolongan.

2. **Nengah Nyappur**:
Sikap suka bergaul, berwawasan luas, toleran, dan fleksibel dalam kehidupan sosial. Orang Lampung dituntut untuk tidak menutup diri, berani keluar membina jejaring, dan menghargai keragaman sesama manusia.

3. **Sakai Sambayan**:
Semangat gotong royong, tolong-menolong tanpa pamrih, dan bahu-membahu dalam menghadapi suka maupun duka kemasyarakatan.

4. **Juluk Adek**:
Tata krama dalam menyandang nama gelar adat kehormatan yang diperoleh setelah menapaki jenjang pernikahan atau kepemimpinan adat, mencerminkan kedewasaan kepribadian dan tanggung jawab moral.`,
    reference: 'Kitab Kuntara Raja Niti & Majelis Penyimbang Adat Lampung'
  },
  {
    title: 'Sesikun & Pepatah Lampung: Mutiara Nasihat Para Leluhur',
    slug: 'sesikun-pepatah-kebijaksanaan-lampung',
    category: 'Sastra & Peribahasa',
    summary: 'Kumpulan ungkapan kiasan, peribahasa (sesikun), dan teka-teki tutur penuh makna kehidupan dari para tetua adat.',
    content: `### Hikmah di Balik Sesikun

Dalam tradisi tutur Lampung, **Sesikun** (peribahasa atau pepatah) digunakan oleh para tetua untuk menyampaikan nasihat, sindiran halus, atau kaidah budi pekerti tanpa menyinggung perasaan lawan bicara.

Beberapa contoh Sesikun legendaris:

1. *"Mak nyepok sai balak, asal seangkonan sai gham rasa"*  
**Artinya**: Bukan mencari kemewahan yang besar, melainkan kehangatan rasa persaudaraan yang kita junjung bersama.

2. *"Kekat huluni helau, tapi dang ngelupako cukut sai mijak tanoh"*  
**Artinya**: Angkatlah kepala dengan rasa percaya diri dan cita-cita tinggi, tetapi jangan pernah melupakan kaki yang tetap berpijak di bumi rendah hati.

3. *"Lamon way lamon rezeki, sangun lamon cawa mak pandai ngelakoni"*  
**Artinya**: Banyak air banyak rezeki melimpah, namun jangan sampai banyak bicara tanpa mampu membuktikannya dalam tindakan nyata.`,
    reference: 'Antologi Sastra Tutur Lampung, Balai Bahasa'
  }
];

export const defaultAdmin = {
  name: 'Administrator KataNusa',
  email: 'admin@katanusa.id',
  password_plain: 'admin123',
  role: 'admin'
};
