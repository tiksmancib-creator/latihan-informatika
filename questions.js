// BANK SOAL INFORMATIKA KELAS XI (FASE F)
// Materi: Konsep Dasar Jaringan Komputer Lokal (LAN), Cara Kerja Internet & Protokol Komunikasi,
// Keamanan Jaringan & Etika Berinternet, Pengenalan Algoritma & Flowchart, serta Pemrograman Dasar C++.
// 60 Soal Lengkap beserta Kunci Jawaban Statis & Pembahasan

const examConfig = {
  title: "CBT INFORMATIKA KELAS XI (FASE F)",
  subject: "Jaringan Komputer, Protokol Internet, Keamanan Siber, Algoritma & Pemrograman C++",
  durationMinutes: 90, // Durasi 90 menit untuk 60 soal
  passingGrade: 75,
  teacherName: "Adis Wibawa Budi Santosa"
};

const questionsData = [
  {
    "id": 1,
    "category": "Jaringan Komputer Lokal (LAN)",
    "question": "Saat kegiatan praktikum berlangsung, seorang siswa mencatat bahwa berbagi printer dan penyimpanan bersama membuat proses kerja kelompok lebih praktis tanpa memindahkan media fisik, sementara pengiriman pesan antar-PC berlangsung cepat secara real-time. Dalam catatan latihan tersebut, manfaat jaringan komputer yang tampak adalah...",
    "options": {
      "A": "Resource sharing dan efisiensi komunikasi",
      "B": "Pengelolaan data lintas negara melalui jalur publik",
      "C": "Pengurangan jumlah server menjadi nol unit",
      "D": "Penggantian seluruh perangkat lunak menjadi perangkat keras",
      "E": "Penghapusan kebutuhan IP Address pada jaringan lokal"
    },
    "correctAnswer": "A",
    "explanation": "Manfaat utama jaringan komputer adalah berbagi sumber daya (resource sharing seperti printer dan data) serta efisiensi komunikasi antar-pengguna secara cepat dan real-time."
  },
  {
    "id": 2,
    "category": "Jaringan Komputer Lokal (LAN)",
    "question": "Dalam diskusi kelas mengenai cakupan wilayah jaringan, dua kelompok membandingkan jaringan di dalam satu gedung sekolah yang dikelola internal dengan jaringan yang menghubungkan antarwilayah menggunakan saluran komunikasi publik. Ciri utama jaringan skala lokal (LAN) pada diskusi tersebut adalah...",
    "options": {
      "A": "Cakupan geografis sangat luas menggunakan router skala besar",
      "B": "Kecepatan tinggi, latensi rendah, dan pengelolaan internal mandiri",
      "C": "Selalu menghubungkan antarnegara melalui jalur publik",
      "D": "Biaya instalasi jauh lebih mahal daripada jaringan antar-kota",
      "E": "Tidak dapat digunakan di dalam satu ruangan atau laboratorium"
    },
    "correctAnswer": "B",
    "explanation": "LAN (Local Area Network) memiliki karakteristik utama berupa jangkauan area terbatas (gedung/lab), kecepatan transmisi data tinggi, latensi rendah, serta dikelola secara mandiri."
  },
  {
    "id": 3,
    "category": "Jaringan Komputer Lokal (LAN)",
    "question": "Ketika berlatih mengidentifikasi perangkat keras jaringan lokal, seorang siswa menemukan kartu jaringan yang mengubah data komputer menjadi sinyal transmisi, perangkat pusat pengarah lalu lintas data dalam LAN, serta perangkat gerbang menuju jaringan luar atau internet. Urutan nama perangkat yang sesuai dengan deskripsi tersebut adalah...",
    "options": {
      "A": "Switch, NIC, dan Router",
      "B": "NIC, Switch, dan Router",
      "C": "Router, NIC, dan Switch",
      "D": "NIC, Router, dan Switch",
      "E": "Switch, Router, dan NIC"
    },
    "correctAnswer": "B",
    "explanation": "NIC (Network Interface Card) mengubah data komputer menjadi sinyal, Switch bertindak sebagai pusat pengarah lalu lintas data LAN, dan Router menghubungkan LAN ke jaringan luar/internet."
  },
  {
    "id": 4,
    "category": "Jaringan Komputer Lokal (LAN)",
    "question": "Pada sesi latihan pemilihan media transmisi, kelompok belajar membandingkan kabel UTP & RJ-45, fiber optic yang mentransmisikan cahaya dengan kecepatan sangat tinggi dan jarak lebih jauh, serta Access Point yang memakai gelombang elektromagnetik (Wi-Fi). Kelebihan sekaligus catatan penting dari Access Point (Wi-Fi) pada materi tersebut adalah...",
    "options": {
      "A": "Lebih fleksibel, namun rentan terhadap interferensi sinyal",
      "B": "Kecepatan cahaya dan jarak paling jauh dibanding kabel",
      "C": "Hanya digunakan untuk menghubungkan PC ke Switch di LAN",
      "D": "Kebal terhadap segala bentuk gangguan gelombang",
      "E": "Tidak menggunakan gelombang elektromagnetik sama sekali"
    },
    "correctAnswer": "A",
    "explanation": "Access Point (Wi-Fi) memberikan fleksibilitas mobilitas nirkabel, namun rentan mengalami gangguan interferensi gelombang frekuensi radio dari lingkungan sekitar."
  },
  {
    "id": 5,
    "category": "Jaringan Komputer Lokal (LAN)",
    "question": "Saat merancang denah jaringan di buku catatan, seorang siswa menuliskan tiga faktor penting dalam memilih topologi: meminimalkan panjang dan jumlah kabel, mendeteksi serta memperbaiki masalah dengan cepat, dan memudahkan penambahan perangkat baru tanpa merombak jaringan. Ketiga faktor tersebut secara berurutan merujuk pada...",
    "options": {
      "A": "Skalabilitas, efisiensi biaya, dan kemudahan troubleshooting",
      "B": "Efisiensi biaya, kemudahan troubleshooting, dan skalabilitas",
      "C": "Kemudahan troubleshooting, biaya tinggi, dan keandalan mutlak",
      "D": "Efisiensi biaya, jalur satu arah, dan kapasitas router",
      "E": "Skalabilitas, pemeliharaan sulit, dan kabel tunggal"
    },
    "correctAnswer": "B",
    "explanation": "Tiga faktor perancangan denah topologi: meminimalkan panjang/jumlah kabel = efisiensi biaya, deteksi dan perbaikan masalah cepat = kemudahan troubleshooting, dan kemudahan menambah perangkat = skalabilitas."
  },
  {
    "id": 6,
    "category": "Jaringan Komputer Lokal (LAN)",
    "question": "Dalam latihan membedakan topologi populer, seorang siswa meninjau topologi Star (terhubung ke satu Switch pusat), Bus (satu jalur kabel utama/backbone), Ring (melingkar, data mengalir satu arah), dan Mesh (setiap node terhubung langsung ke seluruh node lain). Ciri utama topologi Ring berdasarkan catatan tersebut adalah...",
    "options": {
      "A": "Semua node terhubung ke satu Switch pusat",
      "B": "Node terhubung melingkar seperti rantai dan data mengalir satu arah",
      "C": "Setiap node terhubung langsung ke semua node lain dengan biaya tinggi",
      "D": "Hanya memakai satu jalur kabel utama yang rentan kegagalan",
      "E": "Paling populer untuk LAN karena memiliki Switch 24-port"
    },
    "correctAnswer": "B",
    "explanation": "Topologi Ring menghubungkan node-node dalam lingkaran tertutup seperti rantai di mana data mengalir searah dari satu node ke node berikutnya."
  },
  {
    "id": 7,
    "category": "Jaringan Komputer Lokal (LAN)",
    "question": "Pada latihan studi kasus merancang jaringan laboratorium komputer sekolah, dibutuhkan 15 unit PC siswa, 1 PC guru, 1 printer bersama, dan akses internet untuk semua perangkat. Keputusan desain yang dipilih pada studi kasus tersebut adalah...",
    "options": {
      "A": "Topologi Bus, Switch 8-Port, dan tanpa Router",
      "B": "Topologi Star, Switch 24-Port, dan Router sebagai gerbang internet",
      "C": "Topologi Mesh, Switch 16-Port, dan Access Point saja",
      "D": "Topologi Ring, Switch 24-Port, dan NIC eksternal saja",
      "E": "Topologi Star, Router 24-Port, tanpa printer bersama"
    },
    "correctAnswer": "B",
    "explanation": "Untuk 15 PC siswa, 1 PC guru, dan 1 printer (total 17 port perangkat) dengan koneksi internet, pilihan tepat dan terjangkau adalah Topologi Star dengan Switch 24-Port serta Router sebagai gateway internet."
  },
  {
    "id": 8,
    "category": "Jaringan Komputer Lokal (LAN)",
    "question": "Dalam diskusi refleksi jaringan LAN berbasis topologi Star, siswa berlatih menebak kondisi jaringan apabila Switch pusat mengalami kegagalan. Karena Switch pusat mengarahkan lalu lintas data perangkat yang terhubung padanya, kegagalan Switch pusat akan menyebabkan...",
    "options": {
      "A": "Komunikasi perangkat yang terhubung melalui Switch pusat tersebut terganggu",
      "B": "Seluruh perangkat otomatis membentuk topologi Mesh",
      "C": "Router menggantikan seluruh port kabel UTP secara fisik",
      "D": "Data tetap mengalir lancar antar-PC tanpa perangkat pusat",
      "E": "IPv6 otomatis aktif menggantikan Switch"
    },
    "correctAnswer": "A",
    "explanation": "Pada topologi Star, seluruh node terhubung ke satu Switch pusat. Jika Switch pusat rusak/mati, maka seluruh komunikasi perangkat yang terhubung padanya akan terganggu."
  },
  {
    "id": 9,
    "category": "Jaringan Komputer Lokal (LAN)",
    "question": "Ketika berdiskusi tentang alasan mempelajari infrastruktur LAN sebelum membuat aplikasi terintegrasi atau sistem berbasis jaringan, seorang siswa menyimpulkan bahwa perencanaan topologi yang matang menjadi fondasi awal yang penting. Kesimpulan tersebut sejalan dengan pesan refleksi pada materi karena...",
    "options": {
      "A": "Fondasi jaringan yang baik mendukung keandalan sistem dan aplikasi di atasnya",
      "B": "Aplikasi jaringan tidak membutuhkan perencanaan topologi sama sekali",
      "C": "Topologi jaringan hanya diperlukan untuk jaringan WAN antarnegara",
      "D": "Pemahaman LAN hanya berguna untuk mencetak dokumen di printer",
      "E": "Sistem berbasis jaringan tidak memerlukan konektivitas perangkat"
    },
    "correctAnswer": "A",
    "explanation": "Pemahaman infrastruktur dan topologi LAN yang matang merupakan fondasi fisik yang sangat penting agar sistem aplikasi terintegrasi di atasnya dapat berjalan andal dan stabil."
  },
  {
    "id": 10,
    "category": "Internet & Protokol Komunikasi",
    "question": "Saat berlatih menjelaskan proses membuka website, seorang siswa menggambarkan bahwa perangkat pengguna mengirimkan permintaan (request) ke komputer penyedia layanan yang menyimpan data atau aplikasi, lalu komputer tersebut memproses dan mengirimkan tanggapan (response). Dalam alur tersebut, komputer penyedia layanan disebut...",
    "options": {
      "A": "Client",
      "B": "Server",
      "C": "DNS",
      "D": "Layer 1",
      "E": "Router"
    },
    "correctAnswer": "B",
    "explanation": "Dalam model arsitektur Client-Server, client adalah komputer yang meminta data (request), sedangkan server adalah komputer penyedia layanan yang menyimpan data/aplikasi dan merespons (response)."
  },
  {
    "id": 11,
    "category": "Internet & Protokol Komunikasi",
    "question": "Dalam latihan mengenal identitas perangkat di jaringan, seorang siswa menganalogikan IP Address seperti alamat rumah pada surat agar data tidak salah sasaran. Materi juga membedakan IPv4 (32-bit, kapasitas terbatas sekitar 4,3 miliar alamat) dan IPv6 (128-bit untuk menampung miliaran perangkat IoT dan teknologi masa depan). Keunggulan IPv6 dibanding IPv4 pada latihan tersebut adalah...",
    "options": {
      "A": "Panjang alamat 128-bit dengan kapasitas jauh lebih besar untuk perangkat IoT",
      "B": "Panjang alamat 32-bit dengan kapasitas sekitar 4,3 miliar alamat",
      "C": "Mengubah nama domain menjadi kabel jaringan",
      "D": "Menghapus kebutuhan alamat unik pada perangkat",
      "E": "Hanya dapat dipakai pada satu perangkat saja"
    },
    "correctAnswer": "A",
    "explanation": "IPv6 menggunakan format alamat 128-bit yang mampu menyediakan ruang alamat yang sangat masif guna menampung miliaran perangkat IoT dan perkembangan teknologi internet."
  },
  {
    "id": 12,
    "category": "Internet & Protokol Komunikasi",
    "question": "Saat berlatih mengurutkan langkah akses website, seorang siswa menuliskan empat tahap: (1) mengetik nama website seperti google.com, (2) browser bertanya ke DNS, (3) DNS mencari dan mengembalikan IP Address tujuan ke browser, dan (4) browser terhubung ke server untuk menampilkan website. Fungsi utama DNS pada latihan tersebut adalah...",
    "options": {
      "A": "Menerjemahkan nama domain menjadi IP Address yang dipahami komputer",
      "B": "Memecah data besar menjadi paket-paket kecil berurutan",
      "C": "Mengirimkan sinyal cahaya melalui fiber optic",
      "D": "Menyimpan seluruh halaman website di dalam browser",
      "E": "Menggantikan fungsi IPv4 dan IPv6"
    },
    "correctAnswer": "A",
    "explanation": "DNS (Domain Name System) berfungsi sebagai buku telepon internet yang menerjemahkan nama domain yang mudah diingat manusia (seperti google.com) menjadi IP Address numerik yang dipahami mesin."
  },
  {
    "id": 13,
    "category": "Internet & Protokol Komunikasi",
    "question": "Dalam diskusi kelas mengenai bahasa komunikasi jaringan, siswa membahas pentingnya protokol sebagai aturan dan standar resmi transmisi, pemformatan, dan penerimaan data. Salah satu alasan dibutuhkannya protokol menurut materi adalah...",
    "options": {
      "A": "Agar perangkat beda merek dan sistem operasi (OS) bisa saling berkomunikasi",
      "B": "Agar kesalahan data tidak perlu diperiksa sama sekali",
      "C": "Agar urutan paket data menjadi acak saat diterima",
      "D": "Agar pengalamatan tujuan tidak akurat",
      "E": "Agar hanya satu merek komputer yang boleh terhubung"
    },
    "correctAnswer": "A",
    "explanation": "Protokol adalah aturan standar komunikasi data agar perangkat dengan berbagai merek dagang dan sistem operasi (OS) yang berbeda dapat saling terhubung dan bertukar data."
  },
  {
    "id": 14,
    "category": "Internet & Protokol Komunikasi",
    "question": "Pada latihan menganalogikan set protokol TCP/IP, seorang siswa menuliskan bahwa IP ibarat alamat tujuan pada amplop, sedangkan TCP ibarat kurir yang memastikan semua halaman surat sampai lengkap dan berurutan. Tugas utama IP dalam pasangan tersebut adalah...",
    "options": {
      "A": "Membagikan IP Address dan memandu rute paket data ke lokasi tujuan",
      "B": "Menyusun kembali paket data agar tidak ada yang hilang",
      "C": "Menampilkan antarmuka browser kepada pengguna",
      "D": "Mengubah sinyal listrik menjadi gelombang Wi-Fi",
      "E": "Menerjemahkan nama domain menjadi angka"
    },
    "correctAnswer": "A",
    "explanation": "Dalam pasangan TCP/IP, tugas IP (Internet Protocol) adalah memetakan alamat dan memandu perutean (routing) paket data ke tujuan, sedangkan TCP menjamin keutuhan dan urutan paket."
  },
  {
    "id": 15,
    "category": "Internet & Protokol Komunikasi",
    "question": "Saat mempelajari model referensi OSI yang terdiri atas 7 lapisan terstruktur, seorang siswa meninjau Layer 7 (Application), Layer 4 (Transport), dan Layer 1 (Physical). Protokol seperti HTTP, HTTPS, dan FTP berada pada lapisan...",
    "options": {
      "A": "Layer 7 — Application",
      "B": "Layer 4 — Transport",
      "C": "Layer 1 — Physical",
      "D": "Layer 3 — Network",
      "E": "Layer 2 — Data Link"
    },
    "correctAnswer": "A",
    "explanation": "Layer 7 (Application Layer) pada model OSI berfungsi sebagai antarmuka aplikasi dengan jaringan; protokol yang bekerja di sini antara lain HTTP, HTTPS, FTP, dan DNS."
  },
  {
    "id": 16,
    "category": "Internet & Protokol Komunikasi",
    "question": "Dalam latihan alur data OSI, siswa menelusuri proses pengiriman data dari Layer 7 → Layer 1 di sisi pengirim dengan penambahan header di tiap lapisan, lalu transmisi melalui media fisik, dan pembongkaran naik dari Layer 1 → Layer 7 di sisi penerima. Proses pembongkaran naik dari Layer 1 ke Layer 7 di sisi penerima disebut...",
    "options": {
      "A": "Enkapsulasi",
      "B": "De-enkapsulasi",
      "C": "Routing",
      "D": "Debugging",
      "E": "Phishing"
    },
    "correctAnswer": "B",
    "explanation": "Pada sisi penerima, proses pembongkaran paket data lapis demi lapis dari Layer 1 ke Layer 7 disebut de-enkapsulasi (kebalikan dari enkapsulasi di sisi pengirim)."
  },
  {
    "id": 17,
    "category": "Internet & Protokol Komunikasi",
    "question": "Pada aktivitas refleksi \"Surat untuk IP Address\" dan diskusi kelompok, siswa membahas bagaimana IP Address, DNS, protokol TCP/IP, dan model OSI 7 lapisan bekerja bersama. Mengapa pemahaman 7 lapisan OSI membantu teknisi saat troubleshooting?",
    "options": {
      "A": "Karena memudahkan pelacakan masalah secara terstruktur sesuai lapisan kerja jaringan",
      "B": "Karena menghapus kebutuhan pemeriksaan kesalahan pada jaringan",
      "C": "Karena membuat semua kabel jaringan tidak pernah rusak",
      "D": "Karena menggantikan peran DNS dan TCP/IP",
      "E": "Karena hanya berlaku untuk perangkat IoT saja"
    },
    "correctAnswer": "A",
    "explanation": "Model referensi 7 lapisan OSI membantu teknisi melakukan troubleshooting secara terstruktur dengan melacak sumber gangguan mulai dari lapisan fisik (Layer 1) hingga aplikasi (Layer 7)."
  },
  {
    "id": 18,
    "category": "Keamanan Jaringan & Etika",
    "question": "Dalam diskusi kelas bertema peluang dan ancaman dunia digital, siswa mencatat bahwa kehidupan sehari-hari melibatkan transaksi, komunikasi, dan penyimpanan data pribadi online, namun diiringi risiko kebocoran data, penipuan online, malware, dan cyberbullying. Tujuan utama mempelajari keamanan jaringan dan etika berinternet pada pertemuan tersebut adalah...",
    "options": {
      "A": "Mengenali ancaman siber, menerapkan pencegahan, dan mempraktikkan etika berinternet",
      "B": "Menghindari penggunaan komputer dan internet secara permanen",
      "C": "Mengabaikan etika digital demi kecepatan akses online",
      "D": "Memperbanyak penyebaran informasi tanpa verifikasi",
      "E": "Menyerahkan seluruh keamanan akun kepada pihak lain"
    },
    "correctAnswer": "A",
    "explanation": "Tujuan utama mempelajari keamanan siber dan etika digital adalah mampu mengenali berbagai ancaman siber, menerapkan langkah pencegahan mandiri, dan mempraktikkan etika berinternet."
  },
  {
    "id": 19,
    "category": "Keamanan Jaringan & Etika",
    "question": "Saat berlatih mengenali jenis ancaman siber, seorang siswa membedakan phishing (penipuan mencuri data sensitif via pesan/email palsu menyerupai institusi resmi) dengan malware (perangkat lunak berbahaya seperti virus, trojan, ransomware yang merusak sistem). Contoh dari malware berdasarkan materi tersebut adalah...",
    "options": {
      "A": "Virus, trojan, dan ransomware",
      "B": "Email undian palsu menyerupai bank",
      "C": "Penyalahgunaan KTP untuk kejahatan",
      "D": "Kabar bohong yang menyesatkan publik",
      "E": "Norma perilaku warga digital"
    },
    "correctAnswer": "A",
    "explanation": "Malware (malicious software) adalah perangkat lunak perusak sistem komputer; contoh utamanya meliputi virus, trojan, spyware, worm, dan ransomware."
  },
  {
    "id": 20,
    "category": "Keamanan Jaringan & Etika",
    "question": "Dalam diskusi kelompok bertema identity theft dan hoax & disinformasi, siswa mencermati definisi keduanya: identity theft adalah penyalahgunaan informasi pribadi orang lain untuk kejahatan, sedangkan hoax & disinformasi adalah penyebaran informasi palsu yang menyesatkan publik. Pernyataan yang tepat mengenai identity theft adalah...",
    "options": {
      "A": "Penyalahgunaan informasi pribadi orang lain untuk kejahatan",
      "B": "Penyebaran berita bohong yang menyesatkan masyarakat",
      "C": "Perangkat lunak perusak sistem komputer",
      "D": "Langkah verifikasi sebelum membagikan informasi",
      "E": "Kumpulan norma perilaku berteknologi"
    },
    "correctAnswer": "A",
    "explanation": "Identity theft (pencurian identitas) didefinisikan sebagai penyalahgunaan informasi atau data pribadi milik orang lain tanpa izin untuk tujuan kejahatan finansial maupun penipuan."
  },
  {
    "id": 21,
    "category": "Keamanan Jaringan & Etika",
    "question": "Pada sesi diskusi kasus \"Email Hadiah Misterius\", seorang siswa menerima email mengklaim memenangkan hadiah $1.000 dari undian online dan diminta mengklik tautan serta memasukkan data rekening. Tanda kewaspadaan utama pada kasus tersebut adalah...",
    "options": {
      "A": "Permintaan klik tautan dan pengisian data rekening untuk klaim hadiah mencurigakan (phishing)",
      "B": "Email tersebut berasal dari aplikasi pengolah kata lokal",
      "C": "Tidak adanya tawaran hadiah maupun tautan apa pun",
      "D": "Pesan dikirim melalui kabel fiber optic sekolah",
      "E": "Pengirim meminta siswa menerapkan saring sebelum sharing"
    },
    "correctAnswer": "A",
    "explanation": "Tanda bahaya utama (red flag) serangan phishing adalah adanya pesan email tawaran hadiah menggiurkan disertai desakan mengklik tautan tidak resmi dan mengisi data rekening/kredensial."
  },
  {
    "id": 22,
    "category": "Keamanan Jaringan & Etika",
    "question": "Dalam latihan menerapkan prinsip digital citizenship dan komitmen warga digital, siswa mendiskusikan bahwa digital citizenship adalah kumpulan norma perilaku yang sesuai dan bertanggung jawab dalam penggunaan teknologi, serta keamanan siber juga bergantung pada kesadaran dan etika pengguna. Sikap yang sesuai dengan komitmen tersebut adalah...",
    "options": {
      "A": "Menjaga etika, waspada terhadap tautan mencurigakan, dan memverifikasi informasi",
      "B": "Mengklik sembarang tautan dari pesan tidak dikenal",
      "C": "Menyebarkan informasi palsu agar cepat viral",
      "D": "Menganggap teknologi selalu cukup tanpa etika pengguna",
      "E": "Mengabaikan risiko saat memakai Wi-Fi publik"
    },
    "correctAnswer": "A",
    "explanation": "Komitmen warga digital (digital citizenship) yang bertanggung jawab diwujudkan melalui menjaga etika komunikasi, waspada terhadap tautan mencurigakan, dan selalu memverifikasi informasi sebelum menyebarkannya."
  },
  {
    "id": 23,
    "category": "Algoritma & Flowchart",
    "question": "Saat memulai pembelajaran algoritma, seorang guru mengajak siswa mengingat petunjuk menyeduh mi instan di bungkusnya, resep masakan, dan langkah merakit mainan sebagai bentuk awal algoritma. Definisi sederhana algoritma pada materi tersebut adalah...",
    "options": {
      "A": "Urutan langkah yang logis, terstruktur, dan sistematis untuk memecahkan masalah",
      "B": "Bahasa pemrograman C++ yang sudah dikompilasi",
      "C": "Perangkat keras jaringan yang menghubungkan client dan server",
      "D": "Gambar bagan alir tanpa urutan langkah",
      "E": "Kesalahan penulisan tanda titik koma pada kode"
    },
    "correctAnswer": "A",
    "explanation": "Secara sederhana, algoritma adalah urutan langkah-langkah yang logis, terstruktur, dan sistematis untuk memecahkan suatu masalah atau menyelesaikan suatu pekerjaan."
  },
  {
    "id": 24,
    "category": "Algoritma & Flowchart",
    "question": "Dalam latihan mengecek kualitas suatu algoritma, siswa memeriksa tiga kunci wajib yang tercantum pada materi: runtut, logis, dan jelas. Maksud dari runtut adalah...",
    "options": {
      "A": "Terurut dan tidak boleh dibolak-balik",
      "B": "Tidak masuk akal dan sulit dipahami",
      "C": "Ambigu agar memiliki banyak tafsir",
      "D": "Hanya berlaku untuk membuat kopi",
      "E": "Ditulis tanpa langkah awal dan akhir"
    },
    "correctAnswer": "A",
    "explanation": "Syarat 'runtut' dalam algoritma berarti setiap tahapan instruksi harus tersusun terurut secara kronologis dan tidak boleh dibolak-balik."
  },
  {
    "id": 25,
    "category": "Algoritma & Flowchart",
    "question": "Pada latihan ilustrasi mengapa urutan sangat penting, materi menampilkan contoh keliru memakan mi sebelum direbus serta menegaskan bahwa komputer hanya menjalankan instruksi secara harfiah. Implikasi dari sifat komputer tersebut bagi penyusun algoritma adalah...",
    "options": {
      "A": "Langkah algoritma harus tepat dan terurut karena komputer mengeksekusi secara harfiah",
      "B": "Komputer akan memperbaiki sendiri urutan langkah yang terbalik",
      "C": "Urutan langkah tidak berpengaruh selama bahannya tersedia",
      "D": "Algoritma boleh tidak logis asalkan menggunakan banyak simbol",
      "E": "Komputer mengabaikan langkah yang tidak masuk akal"
    },
    "correctAnswer": "A",
    "explanation": "Komputer menjalankan instruksi secara harfiah tanpa memiliki akal budi atau asumsi akal sehat manusia, sehingga urutan dan logika algoritma harus tepat agar hasil eksekusinya benar."
  },
  {
    "id": 26,
    "category": "Algoritma & Flowchart",
    "question": "Dalam latihan mengenal flowchart (bagan alir), siswa membaca bahwa flowchart menggambarkan alur kerja algoritma, mudah dipahami sebelum menulis kode (coding), dan membantu menemukan kesalahan sejak awal. Pada contoh menyiapkan kopi hangat, langkah pengecekan kondisi air ditunjukkan melalui tahapan...",
    "options": {
      "A": "Air Mendidih?",
      "B": "Format IPv6",
      "C": "Syntax Error",
      "D": "Identity Theft",
      "E": "De-enkapsulasi"
    },
    "correctAnswer": "A",
    "explanation": "Pada flowchart pembuatan kopi, proses pengecekan kondisi (keputusan) ditunjukkan pada simbol belah ketupat keputusan: 'Air Mendidih?'."
  },
  {
    "id": 27,
    "category": "Pemrograman Dasar C++",
    "question": "Saat berlatih membaca modul pemrograman dasar C++, seorang siswa mempelajari bahwa komputer tidak memiliki akal sehat seperti manusia dan hanya mengeksekusi instruksi secara urut dan tepat. Salah satu aturan sintaks dasar C++ yang ditegaskan pada modul adalah...",
    "options": {
      "A": "Setiap baris perintah wajib diakhiri dengan tanda titik koma (;)",
      "B": "Setiap variabel wajib ditulis menggunakan huruf kapital semua",
      "C": "Program C++ tidak memerlukan tanda titik koma sama sekali",
      "D": "Perintah cout selalu menggunakan simbol >>",
      "E": "Tipe data int digunakan untuk menyimpan kalimat"
    },
    "correctAnswer": "A",
    "explanation": "Salah satu aturan sintaksis mutlak dalam bahasa C++ adalah bahwa setiap baris pernyataan instruksi wajib diakhiri dengan tanda titik koma (;)."
  },
  {
    "id": 28,
    "category": "Pemrograman Dasar C++",
    "question": "Dalam latihan membuat variabel dan input-output di C++, seorang siswa menulis int skor = 10;, string nama_siswa = \"Budi\";, serta menggunakan cout (<<) dan cin (>>). Fungsi cin dalam interaksi dengan pengguna adalah...",
    "options": {
      "A": "Menerima data yang diketik oleh pengguna melalui keyboard",
      "B": "Menampilkan teks atau nilai ke layar komputer",
      "C": "Membuat keputusan percabangan dengan if dan else",
      "D": "Mengulang blok kode dengan perintah for",
      "E": "Memperbaiki logic error pada rumus matematika"
    },
    "correctAnswer": "A",
    "explanation": "Perintah `cin` bersama operator `>>` (stream extraction) berfungsi menerima masukan data yang diketik oleh pengguna melalui keyboard ke dalam variabel."
  },
  {
    "id": 29,
    "category": "Pemrograman Dasar C++",
    "question": "Pada latihan percabangan (if dan else) serta perulangan (for) di C++, sebuah contoh program memeriksa if (nilai >= 75) untuk menentukan kelulusan, sedangkan for (int i = 0; i < 3; i++) menjalankan blok perintah berulang kali. Jika nilai bernilai 75, kondisi nilai >= 75 akan...",
    "options": {
      "A": "Bernilai benar sehingga menjalankan blok if",
      "B": "Bernilai salah sehingga menjalankan blok else",
      "C": "Menyebabkan syntax error karena memakai >=",
      "D": "Menghentikan program sebelum mencetak teks",
      "E": "Mengubah tipe data int menjadi string"
    },
    "correctAnswer": "A",
    "explanation": "Pada kondisi `nilai >= 75`, jika nilai variabel adalah 75, maka perbandingan `75 >= 75` bernilai `true` (benar), sehingga blok kode di dalam `if` akan dieksekusi."
  },
  {
    "id": 30,
    "category": "Pemrograman Dasar C++",
    "question": "Dalam latihan debugging pada modul C++, kesalahan disebut bug dan proses melacak serta memperbaikinya disebut debugging. Contoh syntax error pada modul adalah lupa memberi tanda titik koma (;) di akhir baris, sedangkan contoh logic error adalah menulis luas = panjang + lebar; saat menghitung luas persegi panjang. Perbedaan utama keduanya adalah...",
    "options": {
      "A": "Syntax error melanggar aturan tata bahasa sehingga program gagal/muncul error, sedangkan logic error membuat program berjalan tetapi hasilnya salah",
      "B": "Syntax error hanya terjadi pada rumus matematika, sedangkan logic error terjadi karena lupa titik koma",
      "C": "Syntax error selalu menghasilkan keluaran yang benar, sedangkan logic error mencegah program berjalan",
      "D": "Debugging adalah nama lain dari bug yang tidak bisa diperbaiki",
      "E": "Logic error hanya terjadi pada perintah for"
    },
    "correctAnswer": "A",
    "explanation": "Syntax error adalah pelanggaran aturan tata bahasa pemrograman sehingga kode gagal dikompilasi, sedangkan logic error adalah kesalahan algoritma/rumus di mana kode berjalan normal tetapi memberikan hasil yang keliru."
  },
  {
    "id": 31,
    "category": "Jaringan Komputer Lokal (LAN)",
    "question": "Dalam evaluasi infrastruktur jaringan sekolah, sebuah ruangan memerlukan koneksi antarperangkat yang cepat, latensi rendah, biaya instalasi terjangkau, serta dikelola secara internal oleh pihak sekolah. Jenis jaringan yang paling tepat memenuhi kriteria ujian tersebut adalah...",
    "options": {
      "A": "LAN (Local Area Network)",
      "B": "WAN (Wide Area Network) lintas negara",
      "C": "Jaringan publik antar-kota ber-router besar",
      "D": "Media Access Point tanpa perangkat lokal",
      "E": "Protokol HTTP tanpa alamat jaringan"
    },
    "correctAnswer": "A",
    "explanation": "Jaringan dengan cakupan area satu ruangan atau gedung sekolah, latensi rendah, kecepatan tinggi, dan dikelola mandiri secara lokal adalah Local Area Network (LAN)."
  },
  {
    "id": 32,
    "category": "Jaringan Komputer Lokal (LAN)",
    "question": "Pada soal evaluasi komponen jaringan lokal, terdapat tiga perangkat keras utama: perangkat yang menerjemahkan data komputer menjadi sinyal transmisi, perangkat pusat pengarah lalu lintas data dalam LAN, dan perangkat penghubung jaringan lokal dengan jaringan luar atau internet. Perangkat yang berperan sebagai penghubung antara jaringan lokal dan jaringan luar atau internet adalah...",
    "options": {
      "A": "Router",
      "B": "NIC",
      "C": "Switch",
      "D": "Kabel UTP",
      "E": "Konektor RJ-45"
    },
    "correctAnswer": "A",
    "explanation": "Router adalah perangkat jaringan yang bertugas menghubungkan jaringan lokal (LAN) ke jaringan luar atau internet serta mengarahkan rute paket data antar-jaringan."
  },
  {
    "id": 33,
    "category": "Jaringan Komputer Lokal (LAN)",
    "question": "Sebuah ujian menguji pemahaman perbandingan media transmisi kabel dan nirkabel berdasarkan materi: koneksi PC ke Switch di LAN umumnya memakai kabel UTP & RJ-45, transmisi cahaya berkecepatan sangat tinggi dan jarak lebih jauh memakai fiber optic, dan Access Point memakai gelombang elektromagnetik (Wi-Fi). Media yang mentransmisikan data menggunakan cahaya dengan kecepatan sangat tinggi dan jarak lebih jauh adalah...",
    "options": {
      "A": "Fiber Optic",
      "B": "Kabel UTP dan RJ-45",
      "C": "Access Point Wi-Fi",
      "D": "Switch 24-Port",
      "E": "NIC internal"
    },
    "correctAnswer": "A",
    "explanation": "Fiber Optic menggunakan serat kaca halus untuk mentransmisikan sinyal data berupa pulsa cahaya dengan kecepatan luar biasa tinggi dan jarak jangkauan yang sangat jauh."
  },
  {
    "id": 34,
    "category": "Jaringan Komputer Lokal (LAN)",
    "question": "Dalam soal ujian analisis topologi, topologi Mesh disebut paling andal karena setiap node terhubung langsung ke seluruh node lain, namun memiliki kelemahan pada aspek...",
    "options": {
      "A": "Biaya tinggi",
      "B": "Tidak memiliki koneksi antar-node",
      "C": "Data hanya mengalir satu arah melingkar",
      "D": "Bergantung pada satu kabel backbone tunggal",
      "E": "Tidak dapat dipakai pada jaringan komputer"
    },
    "correctAnswer": "A",
    "explanation": "Kelemahan terbesar topologi Mesh adalah biayanya yang sangat tinggi dan instalasinya yang rumit karena setiap perangkat harus terhubung langsung ke setiap perangkat lainnya dengan kabel terpisah."
  },
  {
    "id": 35,
    "category": "Jaringan Komputer Lokal (LAN)",
    "question": "Sebuah soal ujian menyajikan topologi Bus, di mana semua node terhubung pada satu jalur kabel utama (backbone). Karakteristik topologi Bus yang tepat menurut materi adalah...",
    "options": {
      "A": "Sederhana namun rentan kegagalan",
      "B": "Paling andal dan berbiaya paling tinggi",
      "C": "Menggunakan satu Switch pusat untuk setiap node",
      "D": "Mengalirkan data melingkar satu arah",
      "E": "Menjadi pilihan desain utama pada studi kasus lab 24-port"
    },
    "correctAnswer": "A",
    "explanation": "Topologi Bus memiliki arsitektur sederhana dengan satu kabel utama (backbone), namun sangat rentan kegagalan karena jika kabel backbone putus, seluruh jaringan akan lumpuh."
  },
  {
    "id": 36,
    "category": "Jaringan Komputer Lokal (LAN)",
    "question": "Dalam rancangan studi kasus laboratorium komputer sekolah yang terdiri atas 15 unit PC siswa, 1 PC guru, 1 printer bersama, dan kebutuhan akses internet seluruh perangkat, ditetapkan penggunaan Switch 24-Port dan topologi Star. Alasan penetapan topologi Star pada keputusan desain tersebut adalah...",
    "options": {
      "A": "Kemudahan pemeliharaan",
      "B": "Ketergantungan pada satu jalur backbone lurus",
      "C": "Penghapusan kebutuhan Router untuk internet",
      "D": "Koneksi langsung antar-node tanpa perangkat pusat",
      "E": "Kapasitas terbatas hanya untuk 1 perangkat"
    },
    "correctAnswer": "A",
    "explanation": "Topologi Star dipilih untuk laboratorium sekolah karena kemudahan instalasi, pemeliharaan, dan troubleshooting; kerusakan pada satu kabel PC tidak mengganggu PC lainnya."
  },
  {
    "id": 37,
    "category": "Jaringan Komputer Lokal (LAN)",
    "question": "Pada soal ujian refleksi perancangan jaringan, ditegaskan bahwa memahami infrastruktur LAN merupakan fondasi penting sebelum membangun aplikasi terintegrasi atau sistem berbasis jaringan. Pernyataan yang paling tepat mendukung gagasan tersebut adalah...",
    "options": {
      "A": "Perencanaan topologi dan pemahaman LAN menentukan kesiapan konektivitas serta keandalan sistem jaringan",
      "B": "Pembuatan aplikasi jaringan tidak memerlukan pemahaman infrastruktur LAN",
      "C": "Topologi Star tidak relevan untuk jaringan laboratorium",
      "D": "Router hanya berfungsi menyimpan data printer bersama",
      "E": "NIC tidak diperlukan pada perangkat di jaringan LAN"
    },
    "correctAnswer": "A",
    "explanation": "Memahami dasar-dasar jaringan lokal (LAN) sangat penting karena konektivitas dan topologi fisik menentukan kesiapan serta keandalan sistem aplikasi berbasis jaringan di atasnya."
  },
  {
    "id": 38,
    "category": "Internet & Protokol Komunikasi",
    "question": "Dalam soal ujian konsep dasar internet, arsitektur Client-Server menjelaskan interaksi antara perangkat pengguna yang mengirim permintaan (request) dan komputer penyedia layanan yang memproses serta mengirim tanggapan (response). Istilah yang tepat untuk tanggapan yang dikirimkan oleh server adalah...",
    "options": {
      "A": "Response",
      "B": "Request",
      "C": "Header",
      "D": "Firewall",
      "E": "Trojan"
    },
    "correctAnswer": "A",
    "explanation": "Dalam siklus Client-Server, client mengirim permintaan data yang disebut 'Request', sedangkan server mengirimkan data balasan yang disebut 'Response'."
  },
  {
    "id": 39,
    "category": "Internet & Protokol Komunikasi",
    "question": "Pada evaluasi identitas digital di jaringan, setiap perangkat memiliki IP Address berupa deretan angka unik agar data tidak salah sasaran. Format IPv4 memiliki panjang alamat...",
    "options": {
      "A": "32-bit",
      "B": "128-bit",
      "C": "64-bit",
      "D": "16-bit",
      "E": "256-bit"
    },
    "correctAnswer": "A",
    "explanation": "Format IPv4 (Internet Protocol versi 4) memiliki panjang alamat 32-bit yang terdiri dari 4 oktet desimal (contoh: 192.168.1.1)."
  },
  {
    "id": 40,
    "category": "Internet & Protokol Komunikasi",
    "question": "Dalam soal ujian alur kerja DNS, ketika pengguna mengetik nama website seperti google.com, browser akan bertanya kepada DNS. Langkah yang dilakukan DNS setelah menerima pertanyaan tersebut adalah...",
    "options": {
      "A": "Mencari dan mengembalikan IP Address tujuan ke browser",
      "B": "Menampilkan halaman website tanpa IP Address",
      "C": "Memutus koneksi browser dari jaringan",
      "D": "Mengubah IPv6 menjadi kabel UTP",
      "E": "Menghapus daftar nama domain di internet"
    },
    "correctAnswer": "A",
    "explanation": "Saat menerima query nama domain dari browser, DNS bertugas mencari dan mengembalikan IP Address server tujuan agar browser dapat menghubungi server tersebut."
  },
  {
    "id": 41,
    "category": "Internet & Protokol Komunikasi",
    "question": "Sebuah soal ujian menanyakan fungsi protokol komunikasi dalam menjaga kualitas pengiriman data. Berdasarkan materi, protokol berperan dalam hal-hal berikut, kecuali...",
    "options": {
      "A": "Mengatur pemeriksaan kesalahan (error checking)",
      "B": "Menjaga pengurutan data tetap benar",
      "C": "Memastikan pengalamatan tujuan akurat",
      "D": "Memungkinkan perangkat beda merek & OS saling berkomunikasi",
      "E": "Menghilangkan aturan dan standar resmi transmisi data"
    },
    "correctAnswer": "E",
    "explanation": "Protokol justru diciptakan untuk menetapkan aturan dan standar resmi transmisi data; pilihan E keliru karena protokol tidak menghilangkan aturan melainkan menegakkannya."
  },
  {
    "id": 42,
    "category": "Internet & Protokol Komunikasi",
    "question": "Pada evaluasi set protokol TCP/IP, TCP (Transmission Control Protocol) memecah data besar menjadi paket-paket kecil, memastikan seluruh paket sampai secara utuh, dan menyusunnya kembali secara berurutan. Peran tersebut paling tepat dianalogikan seperti...",
    "options": {
      "A": "Kurir yang memastikan semua halaman surat sampai lengkap dan berurutan",
      "B": "Alamat tujuan yang ditulis di bagian luar amplop",
      "C": "Buku telepon yang menerjemahkan nama menjadi angka",
      "D": "Kabel fiber optic yang memancarkan cahaya",
      "E": "Aplikasi browser yang menampilkan gambar"
    },
    "correctAnswer": "A",
    "explanation": "Dalam analogi pengiriman pos, TCP diibaratkan kurir teliti yang memastikan semua paket sampai lengkap dan tersusun urut, sedangkan IP adalah alamat tujuan pada amplop."
  },
  {
    "id": 43,
    "category": "Internet & Protokol Komunikasi",
    "question": "Dalam soal ujian model referensi OSI 7 lapisan, Layer 4 (Transport) memiliki peran utama pada...",
    "options": {
      "A": "Pengiriman end-to-end dan pemecahan paket (TCP, UDP)",
      "B": "Transmisi sinyal listrik/cahaya melalui kabel UTP, fiber optik, atau Wi-Fi",
      "C": "Antarmuka langsung dengan aplikasi pengguna (HTTP, HTTPS, FTP)",
      "D": "Penerjemahan nama domain menjadi IPv6",
      "E": "Penyimpanan data undian hadiah"
    },
    "correctAnswer": "A",
    "explanation": "Layer 4 (Transport Layer) pada model OSI bertanggung jawab atas transmisi data end-to-end, pemecahan/penggabungan paket, serta kontrol aliran dan error (protokol TCP dan UDP)."
  },
  {
    "id": 44,
    "category": "Internet & Protokol Komunikasi",
    "question": "Pada soal ujian alur data OSI, data bergerak turun dari Layer 7 → Layer 1 di sisi pengirim dengan penambahan header di setiap lapisan. Proses penambahan lapisan/informasi tersebut hingga siap ditransmisikan melalui media fisik disebut...",
    "options": {
      "A": "Enkapsulasi",
      "B": "De-enkapsulasi",
      "C": "Phishing",
      "D": "Identity theft",
      "E": "Debugging"
    },
    "correctAnswer": "A",
    "explanation": "Enkapsulasi adalah proses penambahan header (dan trailer) pada data di setiap lapisan OSI secara bertahap dari Layer 7 hingga Layer 1 sebelum ditransmisikan."
  },
  {
    "id": 45,
    "category": "Keamanan Jaringan & Etika",
    "question": "Dalam evaluasi keamanan siber, sebuah email palsu dibuat menyerupai institusi resmi untuk menipu korban agar menyerahkan data sensitif. Jenis ancaman siber tersebut adalah...",
    "options": {
      "A": "Phishing",
      "B": "Digital citizenship",
      "C": "Layer 7 — Application",
      "D": "IPv6 — 128-bit",
      "E": "Flowchart"
    },
    "correctAnswer": "A",
    "explanation": "Phishing adalah taktik penipuan rekayasa sosial di mana pelaku menyamar sebagai entitas tepercaya melalui pesan/email palsu untuk mencuri kredensial atau data sensitif korban."
  },
  {
    "id": 46,
    "category": "Keamanan Jaringan & Etika",
    "question": "Sebuah soal ujian mencantumkan data bahwa lebih dari 90% serangan siber dimulai dari email atau tautan yang diklik oleh korban sendiri. Fakta ini menunjukkan bahwa...",
    "options": {
      "A": "Klik pada email atau tautan yang tidak diwaspadai merupakan pintu awal mayoritas serangan siber",
      "B": "Email dan tautan tidak pernah menjadi awal serangan siber",
      "C": "Korban tidak pernah terlibat dalam proses terjadinya serangan siber",
      "D": "Perangkat lunak berbahaya hanya masuk melalui Layer 7 tanpa tautan",
      "E": "Hoax selalu identik dengan ransomware"
    },
    "correctAnswer": "A",
    "explanation": "Data menunjukkan lebih dari 90% serangan siber berawal dari kelalaian pengguna saat mengklik tautan atau lampiran email berbahaya, menegaskan pentingnya kewaspadaan pengguna."
  },
  {
    "id": 47,
    "category": "Keamanan Jaringan & Etika",
    "question": "Dalam soal ujian etika berinternet, digital citizenship didefinisikan sebagai kumpulan norma perilaku yang sesuai dan bertanggung jawab dalam penggunaan teknologi. Konsep ini menekankan bahwa warga digital perlu...",
    "options": {
      "A": "Menggunakan teknologi secara bertanggung jawab sesuai norma perilaku",
      "B": "Mengabaikan etika saat berinteraksi di ruang digital",
      "C": "Menyalahgunakan data pribadi orang lain",
      "D": "Menyebarkan informasi palsu yang menyesatkan",
      "E": "Mengklik tautan penipuan hadiah"
    },
    "correctAnswer": "A",
    "explanation": "Digital citizenship (kewargaan digital) menekankan penggunaan perangkat teknologi dan ruang siber secara bertanggung jawab, beretika, dan taat hukum."
  },
  {
    "id": 48,
    "category": "Keamanan Jaringan & Etika",
    "question": "Pada soal ujian verifikasi informasi (\"Saring Sebelum Sharing\") dan komitmen warga digital, dinyatakan bahwa keamanan siber bukan sekadar tentang teknologi tangguh, melainkan juga kesadaran dan etika penggunanya. Tindakan yang mencerminkan prinsip tersebut adalah...",
    "options": {
      "A": "Memeriksa kebenaran informasi sebelum membagikan dan menjaga etika berinternet",
      "B": "Membagikan informasi palsu demi menarik perhatian",
      "C": "Memasukkan data rekening pada tautan undian misterius",
      "D": "Mengabaikan kesadaran pengguna karena sudah ada perangkat",
      "E": "Memakai jaringan publik tanpa kewaspadaan"
    },
    "correctAnswer": "A",
    "explanation": "Prinsip 'Saring Sebelum Sharing' mengajarkan pengguna untuk memverifikasi kebenaran dan sumber informasi sebelum menyebarkannya, guna mencegah peredaran hoaks."
  },
  {
    "id": 49,
    "category": "Algoritma & Flowchart",
    "question": "Dalam evaluasi pengenalan algoritma, contoh kehidupan sehari-hari yang disebutkan pada materi meliputi petunjuk menyeduh mi instan di bungkusnya, resep masakan, dan langkah merakit mainan. Ketiganya disebut bentuk awal algoritma karena...",
    "options": {
      "A": "Menyajikan langkah-langkah terurut untuk menyelesaikan suatu tugas atau masalah",
      "B": "Ditulis menggunakan bahasa pemrograman C++",
      "C": "Hanya dapat dijalankan oleh server internet",
      "D": "Mengandung kesalahan urutan yang disengaja",
      "E": "Tidak memerlukan kejelasan langkah"
    },
    "correctAnswer": "A",
    "explanation": "Petunjuk resep dan perakitan mainan merupakan bentuk awal algoritma karena memberikan panduan langkah-langkah yang berurutan dan terstruktur untuk menyelesaikan tugas."
  },
  {
    "id": 50,
    "category": "Algoritma & Flowchart",
    "question": "Pada soal ujian tiga kunci wajib algoritma (runtut, logis, jelas), sebuah langkah yang tidak bermakna ganda dan dapat dipahami secara pasti memenuhi kriteria...",
    "options": {
      "A": "Jelas",
      "B": "Tidak runtut",
      "C": "Tidak logis",
      "D": "Acak",
      "E": "Keliru"
    },
    "correctAnswer": "A",
    "explanation": "Syarat 'jelas' (unambiguous) berarti setiap instruksi harus spesifik, tidak bermakna ganda, dan dapat dipahami secara pasti tanpa kebingungan."
  },
  {
    "id": 51,
    "category": "Algoritma & Flowchart",
    "question": "Dalam soal ujian pentingnya urutan algoritma, diberikan ilustrasi keliru memakan mi sebelum direbus serta penegasan bahwa komputer hanya menjalankan instruksi secara harfiah. Mengapa algoritma harus disusun dengan urutan yang tepat?",
    "options": {
      "A": "Karena komputer menjalankan instruksi secara harfiah sehingga urutan yang salah merusak hasil",
      "B": "Karena komputer memiliki akal sehat untuk mengoreksi urutan terbalik",
      "C": "Karena urutan langkah tidak memengaruhi proses penyelesaian masalah",
      "D": "Karena langkah terakhir selalu dijalankan pertama kali",
      "E": "Karena algoritma tidak membutuhkan ketepatan"
    },
    "correctAnswer": "A",
    "explanation": "Komputer menjalankan baris instruksi secara harfiah dari atas ke bawah; urutan instruksi yang terbalik atau keliru akan langsung menghasilkan kesalahan pada hasil akhir."
  },
  {
    "id": 52,
    "category": "Algoritma & Flowchart",
    "question": "Pada soal ujian pengenalan flowchart, bagan alir digunakan untuk menggambarkan alur kerja algoritma agar mudah dipahami sebelum menulis kode dan membantu menemukan kesalahan sejak awal. Pada contoh menyiapkan kopi hangat, setelah merebus air dan memeriksa kondisi air mendidih, tahap berikutnya dalam alur materi adalah...",
    "options": {
      "A": "Memasukkan kopi",
      "B": "Menghapus flowchart",
      "C": "Mengirim request HTTP",
      "D": "Membuat IPv4",
      "E": "Menambah syntax error"
    },
    "correctAnswer": "A",
    "explanation": "Berdasarkan diagram alir pembuatan kopi: setelah merebus air dan memastikan kondisi air mendidih, langkah logis berikutnya adalah menuangkan air / memasukkan kopi."
  },
  {
    "id": 53,
    "category": "Pemrograman Dasar C++",
    "question": "Dalam soal ujian anatomi dasar C++, aturan sintaks dasar menyatakan bahwa setiap baris perintah wajib diakhiri dengan tanda titik koma (;). Jika sebuah baris perintah diakhiri dengan tanda titik koma (;), maka hal tersebut...",
    "options": {
      "A": "Memenuhi salah satu aturan sintaks dasar C++",
      "B": "Menyebabkan logic error pada rumus perkalian",
      "C": "Mengubah tipe data int menjadi string",
      "D": "Menggantikan fungsi cin dan cout",
      "E": "Menghapus fungsi main()"
    },
    "correctAnswer": "A",
    "explanation": "Mengakhiri baris perintah dengan tanda titik koma (;) merupakan pemenuhan salah satu aturan sintaksis dasar yang wajib dipatuhi dalam pemrograman C++."
  },
  {
    "id": 54,
    "category": "Pemrograman Dasar C++",
    "question": "Pada soal ujian variabel dan tipe data C++, int menampung angka bulat (contoh: 10, -5) dan string menampung teks/kalimat (contoh: \"Budi\", \"Kelas X\"). Tipe data yang paling tepat untuk menyimpan nilai \"Kelas X\" adalah...",
    "options": {
      "A": "string",
      "B": "int",
      "C": "cout",
      "D": "cin",
      "E": "if"
    },
    "correctAnswer": "A",
    "explanation": "Teks atau kumpulan karakter seperti 'Kelas X' harus disimpan menggunakan tipe data `string`, sedangkan bilangan bulat disimpan dalam `int`."
  },
  {
    "id": 55,
    "category": "Pemrograman Dasar C++",
    "question": "Dalam soal ujian input dan output C++, cout menggunakan simbol << untuk menampilkan teks atau nilai ke layar, sedangkan cin menggunakan simbol >> untuk menerima data dari keyboard. Simbol dan perintah yang tepat untuk menerima input pengguna dari keyboard adalah...",
    "options": {
      "A": "cin dengan simbol >>",
      "B": "cout dengan simbol >>",
      "C": "cin dengan simbol <<",
      "D": "int dengan simbol <<",
      "E": "string dengan simbol >>"
    },
    "correctAnswer": "A",
    "explanation": "Untuk menerima input data dari keyboard pengguna ke dalam program C++, digunakan perintah `cin` yang dipasangkan dengan operator `>>` (stream extraction)."
  },
  {
    "id": 56,
    "category": "Pemrograman Dasar C++",
    "question": "Perhatikan potongan kode C++ berikut pada soal ujian percabangan:int nilai = 75;if (nilai >= 75) {    cout << \"Selamat, kamu lulus!\";} else {    cout << \"Maaf, silakan coba lagi.\";}Berdasarkan kode tersebut, keluaran yang tampil di layar adalah...",
    "options": {
      "A": "Selamat, kamu lulus!",
      "B": "Maaf, silakan coba lagi.",
      "C": "75",
      "D": "nilai >= 75",
      "E": "Tidak menampilkan apa pun karena terjadi syntax error"
    },
    "correctAnswer": "A",
    "explanation": "Karena nilai adalah 75, maka kondisi `nilai >= 75` bernilai benar (true), sehingga teks yang dicetak ke layar adalah 'Selamat, kamu lulus!'."
  },
  {
    "id": 57,
    "category": "Pemrograman Dasar C++",
    "question": "Perhatikan potongan kode perulangan C++ berikut pada soal ujian:for (int i = 0; i < 3; i++) {    cout << \"Saya semangat belajar Informatika!\" << endl;}Fungsi struktur for pada potongan kode tersebut adalah...",
    "options": {
      "A": "Menjalankan blok perintah secara berulang tanpa menulis baris kode yang sama berkali-kali",
      "B": "Menerima input nama siswa melalui keyboard",
      "C": "Menyimpan teks \"Saya semangat belajar Informatika!\" ke variabel int",
      "D": "Menghentikan seluruh program saat i bernilai 0",
      "E": "Menerjemahkan domain menjadi IP Address"
    },
    "correctAnswer": "A",
    "explanation": "Struktur perulangan `for` digunakan untuk menjalankan blok instruksi berulang kali sesuai batas yang ditentukan tanpa harus mengetik kode yang sama berulang kali."
  },
  {
    "id": 58,
    "category": "Pemrograman Dasar C++",
    "question": "Pada soal ujian debugging C++, terdapat dua jenis kesalahan utama: syntax error dan logic error. Contoh logic error pada modul adalah menghitung luas persegi panjang dengan rumus luas = panjang + lebar;. Cara memperbaiki kesalahan tersebut adalah...",
    "options": {
      "A": "Memperbaiki operator aritmatikanya menjadi luas = panjang * lebar;",
      "B": "Menambahkan tanda titik koma (;) di akhir baris",
      "C": "Mengubah tipe data menjadi string",
      "D": "Menghapus perintah cout",
      "E": "Mengganti nama variabel luas menjadi cout"
    },
    "correctAnswer": "A",
    "explanation": "Rumus luas persegi panjang adalah panjang dikali lebar. Kesalahan penulisan `panjang + lebar` diperbaiki dengan mengganti operator penjumlahan menjadi perkalian (`*`)."
  },
  {
    "id": 59,
    "category": "Pemrograman Dasar C++",
    "question": "Perhatikan program C++ pada bagian evaluasi modul:#include <iostream>using namespace std;int main() {    int usia = 15;    string status;    if (usia >= 17) {        status = \"Dewasa\";    } else {        status = \"Remaja\";    }    cout << status;    return 0;}Jika baris cout << status; dihilangkan tanda titik koma (;) di akhirnya, jenis kesalahan yang muncul adalah...",
    "options": {
      "A": "Syntax error (pelanggaran aturan tata bahasa C++)",
      "B": "Logic error (rumus penjumlahan yang keliru)",
      "C": "Identity theft",
      "D": "Hoax & disinformasi",
      "E": "De-enkapsulasi"
    },
    "correctAnswer": "A",
    "explanation": "Lupa menuliskan tanda titik koma (;) pada akhir baris perintah merupakan pelanggaran aturan tata bahasa bahasa pemrograman, yang diklasifikasikan sebagai Syntax Error."
  },
  {
    "id": 60,
    "category": "Pemrograman Dasar C++",
    "question": "Masih merujuk pada program C++ dengan int usia = 15; dan percabangan if (usia >= 17) { status = \"Dewasa\"; } else { status = \"Remaja\"; } diakhiri cout << status;, keluaran yang akan muncul di layar saat program dijalankan adalah...",
    "options": {
      "A": "Remaja",
      "B": "Dewasa",
      "C": "15",
      "D": "17",
      "E": "usia >= 17"
    },
    "correctAnswer": "A",
    "explanation": "Nilai usia adalah 15. Pada percabangan `if (usia >= 17)`, kondisi bernilai salah (false), sehingga alur masuk ke blok `else` yang mengisi status menjadi 'Remaja'."
  }
];
