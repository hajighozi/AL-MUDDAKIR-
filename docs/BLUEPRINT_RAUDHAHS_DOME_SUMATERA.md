---
title: "Blueprint Prototipe Sekolah Digital Raudhah’s Dome Sumatera"
subtitle: "Rancangan pendidikan, spesifikasi produk, dan rencana uji untuk penyunting, murabbi, perancang produk, serta programmer."
---

## Ringkasan eksekutif

**Edisi 0.1 · 1 Desember 2026 · Draf untuk telaah editorial dan teknis**

**Raudhah’s Dome Sumatera** adalah rancangan pendidikan Throwbadly Project yang menyatukan ketelitian membaca sumber, pembinaan adab, dan pelayanan bagi warga. Prototipe digital membantu murabbi menyediakan rujukan, latihan, serta bahan dialog. Al Muddakir Academy menjadi pintu tahap IQRA’ yang bisa digunakan di semua tempat. Penerapan lokal berfokus pada Sumatera Barat melalui Surau Shift untuk Tazkiyah dan Tan Project untuk Khidmah.

**Hasil prototipe yang dituju.** Seorang peserta bisa memilih ranah, memahami pertanyaan belajar, memeriksa sumber, mencoba satu tugas, membaca umpan balik, dan membawa hasilnya ke percakapan dengan murabbi. Seorang penyunting bisa menelusuri hubungan antara materi, sumber, dan catatan pemeriksaan. Seorang programmer bisa menguji alur itu dari beranda hingga penghapusan progres lokal.

| Untuk siapa | Bagian yang dapat dipakai |
| --- | --- |
| Penyunting dan pengarah pendidikan | Arah, kurikulum, contoh pengalaman belajar, batas klaim, dan gerbang publikasi |
| Programmer dan perancang produk | Arsitektur, data, alur, layar, prioritas implementasi, serta kriteria uji |
| Murabbi dan mitra percontohan | Peran pendamping, kelayakan kegiatan, catatan observasi, dan evaluasi |

Dokumen ini menurunkan rancangan menjadi spesifikasi prototipe. Status perizinan, kesahihan tiap materi, kesiapan mitra, dan efektivitas pendidikan memerlukan pemeriksaan masing-masing. [Halaman audit dan jejak revisi](../audit/index.html)

## Tujuan dan cakupan

**Throwbadly Project** menaungi rancangan pendidikan **Raudhah’s Dome Sumatera**. Tujuannya membimbing santri mengenal Allah dan menghambakan diri kepada-Nya dengan *itqan*, dengan mengharap ridha Allah. Dalam kegiatan belajar, *itqan* tampak pada ketelitian, kesediaan menerima koreksi, dan perbaikan kerja. Murabbi mendampingi peserta memahami sumber, berlatih adab, dan mengerjakan sesuatu yang berguna bagi orang lain. [Kesimpulan Induk, bagian 1–3](https://github.com/hajighozi/AL-MUDDAKIR-/blob/dd077f39f82c63e9dd5439c8c254295e881cb3a7/docs/THROWBADLY_PROJECT_CONCLUSION.md#1-tujuan-induk-pendidikan)

Kitab IQRA’ menjadi landasan pandang. **RSI (Rumah Syariah Indonesia)** adalah nama kurikulum integral dalam konteks Indonesia. Prototipe menguji cara menyajikan, mendampingi, dan menilai pembelajaran. Kesiapan lembaga, kelayakan kegiatan, dan hasil belajar perlu dibuktikan melalui peninjauan dan uji percontohan. An Nahl Minangkabau tercatat sebagai lokasi percontohan yang direncanakan. [Peta koordinasi R150.47](https://github.com/hajighozi/AL-MUDDAKIR-/blob/dd077f39f82c63e9dd5439c8c254295e881cb3a7/docs/R150_47_MASTER_BRANCH_HIERARCHY.md)

| Jalur | Cakupan rancangan | Pengalaman peserta |
| --- | --- | --- |
| **Al Muddakir Academy** | Tahap **IQRA’** untuk semua tempat | Membaca dan mengamati sumber, mengajukan pertanyaan, lalu menggunakan **FAHM** untuk memahami lewat ilmu alat, penalaran, dan bukti. |
| **Surau Shift** | **Tazkiyah**, fokus lokal Sumatera Barat | Berlatih adab melalui keteladanan, dialog, refleksi sukarela, dan bimbingan murabbi. |
| **Tan Project** | **Khidmah**, fokus lokal Sumatera Barat | Menyepakati kebutuhan dengan pihak setempat, mengerjakan karya atau pelayanan yang sesuai kemampuan, lalu meminta umpan balik. |

IQRA’, FAHM, Tazkiyah, dan Khidmah dapat hadir bersama dalam satu pengalaman belajar. Sebutan **tahap IQRA’** menunjukkan pintu masuk Academy yang dapat digunakan dari mana saja. Kegiatan lokal memerlukan kesiapan pendamping dan kesepakatan dengan masyarakat. [Kesimpulan Induk, bagian 2–3](https://github.com/hajighozi/AL-MUDDAKIR-/blob/dd077f39f82c63e9dd5439c8c254295e881cb3a7/docs/THROWBADLY_PROJECT_CONCLUSION.md#2-posisi-proyek)

## Lima Ranah IQRA’

Ranah membantu peserta menemukan materi dan memilih cara memeriksa pertanyaan. Satu objek dapat dikaji dari beberapa ranah. Gunakan istilah berikut pada navigasi Academy.

| Ranah | Contoh materi | Cara memeriksa |
| --- | --- | --- |
| **Qauliyah** | Al-Qur’an dan tafsir, dengan **Lughah** di bawah Al-Qur’an | Baca ayat dan konteksnya. Gunakan nahwu, sharaf, dan balaghah dengan bimbingan guru yang sesuai. |
| **Kauniyah** | Alam, misalnya tanah, tumbuhan, air, dan cahaya | Amati, ukur, bandingkan, dan catat ketidakpastian. |
| **Nafsiyah** | Hadis, sirah, dan keteladanan Nabi dalam susunan modul saat ini | Periksa teks, riwayat, dan syarah bersama guru. |
| **İjtimaiyah** | Masyarakat, sejarah, dan peradaban | Periksa konteks dokumen dan kesaksian yang diperoleh dengan izin. |
| **Nizhamiyah** | Matematika, pola, ukuran, sistem, dan keteraturan | Jelaskan asumsi, perhitungan, serta alasan yang dapat diperiksa ulang. |

Audit masih mencatat perbedaan antara Master Plan yang memberi ruang pada keteladanan Nabi di ranah **Nafsiyah** dan M7-B yang membahas dimensi diri manusia. Relasi istilah **Nizhamiyah** dan **Aqliyah** juga terbuka. Simpan kedua catatan dalam metadata editorial agar perubahan label katalog dapat ditelusuri. [Kesimpulan Induk, bagian 4](https://github.com/hajighozi/AL-MUDDAKIR-/blob/dd077f39f82c63e9dd5439c8c254295e881cb3a7/docs/THROWBADLY_PROJECT_CONCLUSION.md#4-arsitektur-m0m7)

## Alur pembelajaran dan penilaian

1. **Mulai dari pertanyaan.** Guru memilih satu objek kajian (*mawḍū‘*) dan sudut tinjau (*jihāt*). Peserta menyebutkan apa yang ingin diketahui, misalnya apakah sumber mendukung dugaan tertentu.
2. **Telusuri bukti.** Sebutkan sumber, lokasi bagian yang relevan, dan pernyataan yang dapat didukung oleh bagian tersebut. Catat bagian yang belum pasti.
3. **Rancang unit belajar.** Pilih satu tujuan yang dapat diamati. Susun pengalaman, dialog, latihan, refleksi sukarela, atau khidmah sesuai umur, materi, dan kesiapan peserta.
4. **Minta peserta menjelaskan dan memperbaiki.** Gunakan jawaban, produk kerja, atau demonstrasi yang dapat dilihat untuk memberi umpan balik. Beri kesempatan memperbaiki dan menunjukkan alasan di balik perubahan.
5. **Catat bahan yang perlu direvisi.** Murabbi memberi catatan tentang pertanyaan yang membingungkan, sumber yang kurang jelas, dan cara memperbaiki unit.

Arsitektur M0–M7 mencakup tata bukti (M0), cara mengkaji objek (M1), struktur Knowledge Unit (M2), rancangan Learning Unit (M3), hubungan rumah–murabbi–masyarakat (M4), teknologi pendukung (M5), validasi (M6), dan audit klaim (M7). Template M3 memuat **16 komponen** yang dapat dikelompokkan sebagai berikut.

| Kelompok | Komponen unit |
| --- | --- |
| Identitas dan bukti | Identitas, Knowledge Unit, Source, Evidence, Provenance, Validation |
| Kerangka kajian | Mawḍū‘, Jihāt, Maḥmūl atau pernyataan tentang objek, Tujuan Pembelajaran |
| Pengalaman | Story/Experience, Dialog, Reflection, Practice, Khidmah, Assessment |

Lima aspek asesmen M3 ialah **Pengetahuan, Pemahaman, Refleksi, Praktik, dan Khidmah**. Nilai bukti belajar yang dapat diamati, seperti ketelitian mencatat, kejelasan alasan, dan perbaikan setelah umpan balik. Refleksi pribadi dapat dilewati atau diganti dengan catatan tentang cara mengerjakan tugas. Iman, ketakwaan, keikhlasan, dan keadaan batin berada di luar rubrik. [Kesimpulan Induk, bagian 4–5](https://github.com/hajighozi/AL-MUDDAKIR-/blob/dd077f39f82c63e9dd5439c8c254295e881cb3a7/docs/THROWBADLY_PROJECT_CONCLUSION.md#5-kesimpulan-pedagogik)

## Dua belas siklus tahun pertama

Judul dan urutan berikut mengikuti Master Plan Revisi 2.0, 21 November 2026, halaman 4–5 sebagaimana ditranskripsikan pada Kesimpulan Induk. Siklus ini berstatus usulan yang menunggu penyesuaian dengan umur peserta, kapasitas guru, konteks setempat, dan kalender. Pilih satu siklus untuk uji awal dan gunakan hasilnya saat meninjau siklus lain. [Kesimpulan Induk, bagian 6](https://github.com/hajighozi/AL-MUDDAKIR-/blob/dd077f39f82c63e9dd5439c8c254295e881cb3a7/docs/THROWBADLY_PROJECT_CONCLUSION.md#6-kurikulum-tahun-pertama--12-siklus-lengkap-dan-terverifikasi-dari-sumber)

| No. | Judul siklus | Contoh kegiatan dari sumber |
| --- | --- | --- |
| 01 | **Aku, guru, dan cara belajar** | Mengatakan “saya belum tahu”, bertanya, menjelaskan ulang dan memperbaiki jawaban. |
| 02 | **Daun, cahaya, dan air** | Memeriksa kondisi tanah sebelum memutuskan penyiraman. |
| 03 | **Bunyi, bahasa, dan makna** | Talaqqi dan perbaikan bacaan sesuai koreksi guru. |
| 04 | **Rumah, keluarga, dan nagari** | Menolong pekerjaan yang memang diperlukan keluarga, dengan umpan balik sukarela. |
| 05 | **Angka, bentuk, dan pola** | Mengukur rak menggunakan satuan konsisten dan mengecek perbedaan hasil. |
| 06 | **Hadis, kabar, dan kebenaran** | Memeriksa sumber perkataan yang dinisbatkan pada Nabi dan membetulkan atribusi. |
| 07 | **Sawah, kebun, dan pangan** | Mendengar petani dengan izin, mengoreksi catatan, dan menjaga amanah pangan. |
| 08 | **Kisah Nabi, ulama, dan adab** | Menggunakan riwayat yang diperiksa lalu melatih amanah seperti mengembalikan titipan. |
| 09 | **Permainan tradisional dan kebudayaan** | Bermain congkak dengan aturan dan giliran adil serta hitungan yang jujur. |
| 10 | **Langit, waktu, dan perubahan** | Mengamati bayang-bayang dan bersiap sesuai jadwal salat pondok. |
| 11 | **Buku, novel, kaba, dan kreativitas** | Membaca sukarela, menyebut pengarang, dan membedakan fiksi dari kisah faktual. |
| 12 | **Masalah nyata yang dapat ditolong** | Mendengar kebutuhan warga, mengerjakan proyek kecil yang aman, dan menanyakan manfaatnya. |

## Contoh unit belajar · Padang Longang

**Pertanyaan peserta:** Apa yang perlu diperiksa sebelum mengusulkan percobaan kopi di bawah pinus?

| Bagian | Rancangan pengalaman belajar |
| --- | --- |
| **Tujuan** | Peserta mencatat dua pertanyaan tentang kondisi lingkungan dan menjelaskan bukti yang dibutuhkan untuk menjawabnya. |
| **IQRA’ dan FAHM** | Baca studi kasus dengan guru. Telusuri perbedaan antara temuan penelitian di lokasi lain, usulan kebijakan setempat, dan kebutuhan bukti tentang cahaya, tanah, atau air di lokasi ini. |
| **Tazkiyah · Surau Shift** | Latih menyimak, menunggu giliran, dan menyampaikan kembali pendapat teman sebelum menanggapi. Beri pilihan untuk berdiskusi dalam pasangan atau menulis tanggapan. |
| **Khidmah · Tan Project** | Buat lembar usulan pertanyaan untuk diskusi warga dan penyuluh. Murabbi memeriksa keamanan dan kelayakan sebelum memberi tugas lapangan. Peserta dapat menyelesaikan kegiatan di kelas menggunakan bahan yang disiapkan guru. |
| **Bukti belajar** | Peserta menyerahkan satu lembar yang membedakan pengamatan, dugaan, dan hal yang perlu diperiksa. Murabbi memberi umpan balik atas ketepatan sumber, hubungan bukti dengan kesimpulan, dan perbaikan draf. |
| **Batas kesimpulan** | Angka 75 ha dalam naskah usulan adalah luas kawasan kajian. Luas penebangan, keberadaan program bioetanol, dan kelayakan kopi seluruh kawasan memerlukan bukti setempat. Unit ini adalah rancangan belajar dan belum menghasilkan data atau dampak lapangan. |

[Studi kasus Padang Longang](https://github.com/hajighozi/AL-MUDDAKIR-/blob/dd077f39f82c63e9dd5439c8c254295e881cb3a7/khidmah-lingkungan/padang-longang/index.html) · [Naskah usulan kebijakan](https://github.com/hajighozi/AL-MUDDAKIR-/blob/dd077f39f82c63e9dd5439c8c254295e881cb3a7/khidmah-lingkungan/padang-longang/usulan-kebijakan.md)

## Arsitektur prototipe dan pilihan media

Rancangan teknis memakai satu sumber konten yang ditinjau dan memberi tiap media tanggung jawab yang jelas. Beranda web statis yang sudah ada menjadi pintu masuk tahap IQRA’ untuk semua tempat. Materi dapat disajikan di browser ponsel, di komputer kelas, dalam paket luring, atau sebagai lembar belajar untuk pendamping. Pilihan media mengikuti kebutuhan materi, perangkat yang tersedia, akses internet, dan kemampuan tim merawatnya.

| Media | Fungsi awal | Syarat penerapan |
| --- | --- | --- |
| Web responsif | Katalog ranah, peta ilmu, rujukan, dan latihan yang sudah tersedia | Berfungsi dengan tautan langsung serta tata letak ponsel. Katalog dasar bisa dibuka tanpa JavaScript. |
| Paket luring atau PWA | Membuka ulang paket materi yang sengaja disimpan pada perangkat | Beri pilihan unduh, tampilkan edisi dan ukuran, dan uji cache, pembaruan, serta pembukaan tanpa jaringan. PWA membutuhkan HTTPS pada layanan publik. |
| Lembar cetak dan media kelas | Panduan murabbi, pertanyaan diskusi, praktik lokal, dan alternatif saat perangkat terbatas | Gunakan ID dan edisi yang sama dengan materi digital. Sediakan versi teks untuk informasi yang muncul pada ilustrasi atau rekaman. |
| Aplikasi perangkat atau media interaktif | Pengalaman yang membutuhkan kemampuan perangkat tertentu | Pertimbangkan setelah uji lapangan menunjukkan kebutuhan. Gunakan paket materi yang sama dan sediakan jalur alternatif yang setara. |

### Rute dan modul

| Rute atau komponen | Keadaan dan tanggung jawab |
| --- | --- |
| `/` dan `/#peta-ilmu` | Katalog IQRA’ yang ada. Tampilkan pilihan kartu/daftar, filter ranah, pencarian, dan tautan ke peta ilmu. |
| `/al-muddakir-quran/` dan `/al-muddakir-lughah/` | Qauliyah. Katalog menempatkan Lughah di bawah Al-Qur’an dan mempertahankan tautan langsung ke halaman Lughah. |
| `/al-muddakir-alam/`, `/al-muddakir-hadis/`, `/al-muddakir-peradaban/`, `/al-muddakir-matematika/` | Peta materi Kauniyah, Nafsiyah, İjtimaiyah, dan Nizhamiyah pada katalog. Status kandidat atau draf terlihat sebelum peserta memilih materi. |
| `/al-muddakir-faculties/` | Mesin uji untuk 9 unit pilot Alam, Peradaban, dan Matematika. Pertahankan parameter fakultas/unit yang telah dipakai oleh tautan peta. |
| `/hurairah-world/` | Media pengalaman dengan penyimpanan dunia permainan dan service worker tersendiri. Integrasi materi perlu telaah per unit. |
| `/audit/`, `/audit/#sumatera-barat`, `/blueprint/`, `/open-knowledge/` | Audit publik, keterangan jalur lokal Sumatera Barat, blueprint, dan perpustakaan rujukan. Semua rute tetap dapat dibuka tanpa akun. |
| `/khidmah-lingkungan/padang-longang/` | Studi kasus publik yang dapat ditautkan dari Tan Project. Tugas lapangan dirancang dan didampingi secara lokal. |

Usulan komponen program adalah katalog ranah, panel asal-usul materi, penampil unit, mesin latihan lokal, serta pembuat paket luring. Gunakan daftar katalog yang sama untuk navigasi kartu dan daftar. Untuk rute lama, pertahankan nama file dan parameter yang sudah dipublikasikan. Bila format materi berubah, gunakan adaptor baca untuk paket lama dan uji tautan langsung sebelum rilis.

## Model data, asal-usul materi, dan integrasi M0–M7

Simpan materi yang boleh dipublikasikan sebagai Markdown atau JSON berversi. Validasi dan bentuk indeks saat menyiapkan rilis, lalu hasilkan HTML yang dapat ditelusuri, paket JSON untuk media interaktif, dan lembar siap cetak bila dibutuhkan. Mulai dengan berkas yang sudah ada di `knowledge-core/registry.json`, `learning-core/pedagogy.json`, dan `al-muddakir-faculties/curriculum.json`. Tautkan ID yang sudah ada. Jika dua data berbeda, catat konflik dan pilih sumber yang berwenang sebelum menyinkronkannya.

| Lapisan | Kontrak implementasi |
| --- | --- |
| M0 · Konstitusi ilmiah | Definisi jenis klaim dan sumbu status. Publikasi memakai keputusan editorial yang terdokumentasi. |
| M1 · Mesin ilmu | Catat objek kajian, sudut kajian, hal yang dinyatakan, dan jalan memperoleh pengetahuan. |
| M2 · Arsitektur pengetahuan | Simpan unit pengetahuan ber-ID tetap, relasi bertipe, serta bukti dan lokator untuk setiap relasi yang dinyatakan. |
| M3 · Tarbiyah | Bentuk unit belajar dengan tujuan yang dapat diamati, materi, praktik, umpan balik, dan rujukan ke unit pengetahuan. |
| M4 · Ekosistem | Lampirkan panduan murabbi dan petunjuk pelaksanaan lokal untuk aktivitas yang memerlukannya. |
| M5 · Teknologi | Sajikan katalog, pencarian, dan paket materi dari korpus yang haknya jelas. Pastikan kutipan dan asal-usul sumber tampil pada layar terkait. |
| M6 · Validasi | Catat jenis pemeriksaan, edisi yang diperiksa, hasil, tanggal, dan langkah tindak lanjut. |
| M7 · Master audit | Rekam konflik, duplikasi, bukti yang kurang, dan koreksi. Sediakan riwayat revisi bagi editor dan tautan audit publik yang relevan. |

| Entitas | Bidang minimum |
| --- | --- |
| `Source` | ID, judul, edisi, penerbit/pemilik, hak akses dan penggunaan, URL publik jika tersedia |
| `Passage` dan `Evidence` | ID potongan sumber dan lokator, lalu catatan bukti yang menunjuk potongan tersebut dan menjelaskan relevansinya |
| `Claim` | Rumusan, objek/sudut/predikat, daftar ID bukti pendukung atau pembanding, batas klaim, dan status |
| `KnowledgeUnit` dan `Relation` | ID, ranah, topik, klaim terkait, jenis relasi, tujuan relasi, dan lokator buktinya |
| `LearningUnit` | ID, versi, tautan ke unit pengetahuan, profil akses, dan 16 unsur M3 |
| `Provenance`, `Validation`, `ReferenceSet` | Asal dan jejak perubahan, rekaman pemeriksaan beralasan, dan himpunan rujukan yang digunakan |

Pisahkan `epistemicStatus` (A/B/C/Gap), `auditStatus` (misalnya PENDING, SUPPORTED, atau DISPUTED), `validationStatus` (misalnya UNVALIDATED atau SOURCE_SUPPORTED), `editorialStatus` (draft, under_review, approved, blocked), dan kode dokumen historis bila relevan. Persetujuan editorial berlaku untuk edisi yang ditinjau. Data publik hanya memuat bidang yang secara eksplisit disetujui untuk publikasi. Tampilkan perbedaan yang tercatat, seperti cakupan Nafsiyah dan istilah Nizhamiyah/Aqliyah, bersama sumber dan tanggalnya.

Template unit M3 menyimpan identitas, Knowledge Unit, Source, Evidence, Mawḍū‘, Jihāt, Maḥmūl, tujuan, cerita/pengalaman, dialog, refleksi, praktik, khidmah, asesmen, provenance, dan validasi. Hubungkan prasyarat yang bersifat saran dengan alasan pedagogis. Versi baru mempertahankan ID jika bahan merujuk pada unit yang sama.

### Contoh paket minimal untuk pengujian

Contoh berikut memakai data rekaan. Nilai status dan ID berfungsi sebagai data latihan implementasi.

```json
{
  "schemaVersion": 1,
  "source": {
    "id": "src-demo-01",
    "title": "Lembar pengamatan rekaan",
    "edition": "fixture-1",
    "rights": "contoh asli untuk pengujian"
  },
  "passage": { "id": "ps-demo-01", "sourceId": "src-demo-01", "locator": "Tabel 1, baris 2–3" },
  "evidence": { "id": "ev-demo-01", "passageId": "ps-demo-01", "note": "Dua pengukuran rekaan pada interval yang sama." },
  "claim": {
    "id": "cl-demo-01",
    "text": "Pada contoh rekaan, catatan kedua lebih tinggi daripada catatan pertama.",
    "evidenceIds": ["ev-demo-01"],
    "epistemicStatus": "C",
    "auditStatus": "PENDING",
    "validationStatus": "UNVALIDATED",
    "editorialStatus": "draft"
  },
  "knowledgeUnit": { "id": "ku-demo-01", "realm": "kauniyah", "claimIds": ["cl-demo-01"] }
}
```

Validasi paket sebelum dirilis. Tolak ID ganda, rujukan putus, nilai status di luar daftar, dan paket dengan versi skema yang belum dapat dibaca. Tampilan publik memakai teks biasa dari masukan yang belum dipercaya, tautan URL aman, dan HTML yang telah disaring bila materi perlu format kaya. Data bukti atau proses editorial yang sifatnya privat tidak masuk ke paket distribusi.

### Kontrak antarmedia yang diusulkan

| Antarmuka | Data masuk | Hasil |
| --- | --- | --- |
| Indeks katalog | Versi paket, daftar ranah, judul, kata kunci, status, dan tautan unit | Jelajah yang konsisten di web, paket luring, dan lembar panduan. |
| Pemuatan unit | ID dan versi unit, atau parameter lama dari URL | Materi, daftar referensi, latihan, dan alternatif teks. Kesalahan pemuatan menghasilkan pesan dan jalan kembali. |
| Rekam kemajuan lokal | ID unit stabil, versi skema, dan keadaan latihan yang dikenali | Progres di perangkat dapat dibaca kembali atau dihapus. Penyimpanan yang gagal menghasilkan status yang jelas. |
| Distribusi paket | Versi paket dan daftar berkas yang diizinkan | Paket utuh yang dapat diverifikasi sebelum diaktifkan dan dapat dipakai ulang sesuai kemampuan medianya. |

Terapkan batas cakupan cache per media dan gunakan nama cache berversi. Uji satu perangkat dengan paket lama yang masih tersimpan sebelum merilis versi baru. Bila media baru membutuhkan layanan server, dokumentasikan kebutuhan itu serta dampaknya pada pemeliharaan dan data peserta sebelum memilih penyedia.

## Pembelajaran luring, aksesibilitas, dan pelindungan data

**Alur peserta.** Buka ranah atau unit melalui URL langsung, baca tujuan dan sumber, lakukan latihan, lihat umpan balik, lalu lanjut atau mulai ulang. Beri pengguna pilihan untuk menyimpan kemajuan pada perangkat. Prototipe dapat menyimpan ID unit, revisi materi, dan keadaan selesai/latihan dicoba sebagai data lokal. Beri cara menghapusnya. Modul komputer bersama perlu keterangan bahwa orang lain yang memakai profil browser sama dapat melihat progres yang tersimpan.

**Ketahanan penyimpanan.** Pembacaan progres memeriksa versi skema dan tipe nilai, serta menggunakan data awal yang aman jika penyimpanan diblokir atau rusak. Perbarui progres memakai ID unit yang stabil. Jangan menimpa penyimpanan permainan ketika memperbarui katalog atau mesin latihan. Untuk paket luring, unduh aset lengkap sebelum menandai paket siap. Simpan paket lama sampai pembaruan baru utuh, dan beri pilihan kembali ke materi saat jaringan terputus.

**Aksesibilitas.** Gunakan judul semantis, urutan fokus, label formulir, kontras, teks alternatif, dan status yang dapat dibaca pembaca layar. Izinkan pembesaran teks, navigasi papan ketik, serta pilihan gerak minimum. Tandai blok Arab dengan `lang="ar" dir="rtl"` dan pisahkan fragmen Arab/Latin bila diperlukan dengan `bdi`. Uji harakat, angka, tanda baca, salin-tempel, dan giliran fokus pada browser ponsel serta desktop. Tambahkan transkrip untuk audio dan alternatif teks untuk pengalaman interaktif.

**Privasi dan keamanan.** Tahap awal berlangsung tanpa akun publik, pelacakan iklan, lokasi presisi, foto peserta, atau unggahan jurnal batin. Catatan pendampingan lokal ditangani oleh pelaksana dengan akses terbatas dan jadwal penghapusan yang jelas. Pengembang dapat memakai data rekaan untuk pengujian. Pisahkan draf editorial dari direktori publik, gunakan HTTPS untuk distribusi, dan uji apakah paket publik hanya berisi materi yang telah disetujui. AI, bila dievaluasi pada fase berikutnya, membantu pencarian atau penataan sumber dengan tinjauan manusia dan tanpa memproses data pribadi anak.

## Uji penerimaan programmer

Tabel ini menetapkan kriteria untuk fitur yang dirancang. Catat hasil per fitur saat implementasinya tersedia.

| Cerita penggunaan | Kriteria penerimaan |
| --- | --- |
| Peserta ingin menemukan Lughah | Tautan Lughah muncul di bawah kartu Al-Qur’an. Pencarian “nahwu” menemukan kartu terkait. Tampilan kartu dan daftar membuka tujuan yang sama pada ponsel maupun desktop. |
| Peserta membuka modul dari tautan guru | URL langsung membuka unit yang dituju. Bila ID tidak dikenal, halaman menampilkan pesan dan tautan yang membawa pengguna kembali ke katalog. |
| Peserta melanjutkan belajar dengan jaringan terbatas | Paket yang ditandai siap dapat dibuka ulang tanpa jaringan dan menampilkan edisinya. Saat pengunduhan terputus, paket lama tetap dapat dibuka. |
| Peserta menggunakan browser bersama | Pemberitahuan penyimpanan lokal terlihat, penghapusan progres bekerja, dan latihan tetap bisa dipakai ketika penyimpanan dinonaktifkan. |
| Editor memperbaiki sumber | Rilis baru menampilkan edisi baru dan jejak koreksi. Referensi yang putus atau materi tanpa izin publikasi gagal pada pemeriksaan penerbitan. |
| Peserta memakai papan ketik atau membaca Arab | Semua kontrol dapat dicapai dan dioperasikan, fokus terlihat, isi prototipe terbaca pada lebar 320 piksel dan pembesaran 200%, serta teks Arab tampil sesuai arah baca. |
| Murabbi hendak memakai panduan Sumatera Barat | Jalur Tazkiyah atau Khidmah memberi penjelasan lokal serta bahan yang dapat dibaca/cetak tanpa membuat akun atau meminta informasi pribadi peserta. |
| Tim ingin merilis revisi | Tes modul yang ada, tautan, pembukaan luring, privasi paket, dan uji browser lulus. Bukti teknis, editorial, dan uji terbatas dicatat terpisah. |

Jalankan `node al-muddakir-faculties/tests.mjs` dan `node hurairah-world/tests.mjs` untuk regresi yang sudah tersedia. Tambahkan pemeriksaan skema dan uji browser sesuai perubahan nyata. Catat pada setiap kandidat rilis siapa yang memeriksa, edisi yang diuji, perangkat/browser, hasil, dan temuan yang masih terbuka.

Rujukan teknis mencakup [Kesimpulan Induk Raudhah’s Dome](https://github.com/hajighozi/AL-MUDDAKIR-/blob/dd077f39f82c63e9dd5439c8c254295e881cb3a7/docs/THROWBADLY_PROJECT_CONCLUSION.md) · [Checkpoint R-129](https://github.com/hajighozi/AL-MUDDAKIR-/blob/dd077f39f82c63e9dd5439c8c254295e881cb3a7/docs/R129_INTEGRATION_CHECKPOINT.md) · [Arsitektur belajar R-133](https://github.com/hajighozi/AL-MUDDAKIR-/blob/dd077f39f82c63e9dd5439c8c254295e881cb3a7/docs/R133_PEDAGOGY.md).


## Alur layar dan paket kerja awal

Gunakan alur **Katalog → Unit → Latihan → Umpan balik → Sumber dan koreksi** untuk uji pertama. Tampilkan tujuan, perkiraan kebutuhan alat, dan status penerbitan saat peserta membuka unit. Simpan tautan langsung agar murabbi dapat membagikan satu unit tanpa mengarahkan peserta kembali dari beranda.

| Layar | Informasi dan tindakan utama |
| --- | --- |
| Katalog IQRA’ | Cari topik atau pilih ranah. Tampilkan satu kartu Al-Qur’an dengan tautan tersendiri ke Lughah. Tampilan daftar dan kartu memakai materi yang sama. |
| Halaman unit | Judul, status, tujuan, pertanyaan pembuka, sumber beserta lokator, pilihan baca/dengar bila tersedia, dan tombol mulai latihan. |
| Latihan dan umpan balik | Instruksi, ruang jawaban yang sesuai, tombol kirim atau periksa, alasan jawaban, dan pilihan coba lagi. Untuk tugas terbuka, tampilkan pedoman menilai jawaban. |
| Riwayat di perangkat | Daftar unit yang sudah dicoba, lanjutkan, dan hapus progres. Tampilkan pesan jika penyimpanan tidak tersedia agar peserta tahu bahwa sesi tidak tersimpan. |
| Jalur setempat | Kartu Surau Shift dan Tan Project di bagian Sumatera Barat. Panduan jelaskan kesiapan, peran pendamping, alternatif di kelas, dan tindak lanjut. |
| Audit dan koreksi | Tanggal serta status dokumen, penjelasan yang dapat dibuka, rujukan, tautan commit, dan cara menemukan revisi terbaru. |

**Rilis uji pertama.** Prioritaskan satu unit utuh, satu contoh pemeriksaan sumber, satu latihan dengan umpan balik, serta fitur mulai ulang. Setelah uji itu, pertimbangkan paket luring versi uji, panduan cetak, dan satu kegiatan lokal dengan pendamping. Video, permainan tambahan, aplikasi khusus, dan alat AI menunggu kebutuhan yang didukung hasil uji.

## Istilah kerja

- **Murabbi** adalah pendamping belajar yang menyiapkan sesi, mengamati pekerjaan peserta, dan memberi umpan balik.
- **Ilmu alat** adalah perangkat untuk memahami sumber, seperti nahwu, sharaf, balaghah, logika, dan metode penelitian.
- **Lokator** adalah penunjuk bagian sumber, seperti halaman, bab, ayat, atau nomor rekaman.
- **Mawḍū‘, jihāt, dan maḥmūl** masing-masing menunjuk objek, sudut tinjau, serta hal yang dinyatakan tentang objek.
- **Unit pengetahuan** menyimpan klaim, rujukan, dan relasi. **Unit belajar** mengolahnya menjadi tujuan, kegiatan, praktik, serta asesmen.
- **Provenance** adalah jejak asal dan perubahan materi yang memungkinkan editor menemukan kembali sumber dan keputusan.

## Brief editorial dan kewenangan penerbitan

Gunakan bahasa Indonesia yang jelas bagi peserta didik, pendamping, dan pembaca umum. Beri padanan sederhana saat istilah seperti *murabbi*, *jihāt*, atau *khidmah* muncul pertama kali. Sediakan tujuan, kegiatan, cara mengetahui kemajuan, dan rujukan yang bisa ditelusuri pada setiap halaman belajar. Tulis instruksi kegiatan dengan kata kerja dan contoh yang dapat dilakukan oleh pembaca.

Pertahankan ejaan nama, teks Arab, tanda baca, dan atribusi sesuai edisi sumber. Tampilkan terjemahan dan catatan editor sebagai bagian berlabel. Keterangan ilustrasi, teks alternatif, transkrip, atau takarir menjelaskan fungsi medianya. Contoh yang dikarang untuk latihan diberi label **simulasi**. Pada halaman terbuka, status draf, peninjauan, atau rilis tampak bagi pembaca.

| Peran yang diusulkan | Tanggung jawab dan keputusan |
| --- | --- |
| Pemilik program | Menetapkan tujuan, cakupan, dan prioritas. Memutuskan kesiapan percontohan serta pencatatan keputusan bersama penanggung jawab terkait. |
| Editor penanggung jawab | Menjaga konsistensi istilah, keterbacaan, lisensi, dan riwayat redaksi. Menetapkan status penerbitan setelah masukan penelaah dituntaskan. |
| Penelaah bidang | Memeriksa teks, edisi, penafsiran, atau metode menurut kompetensi. Mencatat klaim yang didukung, diperselisihkan, dan menunggu sumber. |
| Murabbi dan perancang pembelajaran | Menetapkan kecocokan usia, bantuan yang dibutuhkan peserta, instruksi kegiatan, dan rubrik tindakan teramati. Menyesuaikan kegiatan lokal bersama mitra. |
| Penanggung jawab perlindungan peserta | Menilai risiko kegiatan dan data, mengelola jalur pelaporan, dan berwenang menangguhkan kegiatan jika perlindungan peserta belum terpenuhi. |
| Pengembang dan penguji | Menerjemahkan spesifikasi menjadi antarmuka, menguji isi, aksesibilitas, penyimpanan, dan rute, serta mencatat commit dan hasil pengujian. |
| Penanggung jawab rilis | Menerbitkan versi yang telah ditinjau, memeriksa halaman yang diterbitkan, mencatat perubahan dan menyiapkan pemulihan bila muncul masalah. |

**Alur penerbitan yang diusulkan**

1. Editor mencatat edisi, lokator, pemegang hak, izin penggunaan, dan tujuan pelajaran saat menerima materi.
2. Penulis membuat draf pelajaran. Penelaah bidang memeriksa sumber dan bukti. Murabbi memeriksa kegiatan, bahasa, dan rubrik untuk kelompok usia yang dituju.
3. Editor mencatat tanggapan dan keputusan atas catatan penelaah. Klaim dengan bukti yang belum cukup diberi status yang sesuai. Materi yang menunggu izin tetap berada di ruang kerja terbatas.
4. Pengembang menyiapkan pratinjau. Penguji memeriksa versi yang sama dengan yang akan diterbitkan, termasuk perangkat sempit, keyboard, penyimpanan, dan navigasi.
5. Editor dan penanggung jawab rilis mencatat persetujuan publikasi, versi, serta ruang lingkupnya. Simpan riwayat perubahan dan sediakan jalur pelaporan koreksi. Jika ada masalah, tandai materi untuk ditinjau ulang atau tarik versi tersebut, catat alasannya, dan pulihkan versi yang aman.

## Kesiapan produk dan urutan pengerjaan

| Cakupan | Keadaan yang dapat diperiksa |
| --- | --- |
| Beranda Academy dan audit | Prototipe web memuat katalog lima Ranah IQRA’, tautan Lughah di bawah Al-Qur’an, dan catatan audit publik. Ketersediaan pada domain tertentu diperiksa untuk tiap rilis. |
| Materi Academy | Modul percontohan Alam, Peradaban, dan Matematika berisi tiga contoh unit per bidang. Peta ilmu lain dan catatan sumber mengikuti status draf serta penelaahan masing-masing. |
| Media dan penerapan lokal | Hurairah World tersedia sebagai media pengalaman, serta ada studi kasus Padang Longang untuk latihan khidmah. Pelaksanaan Surau Shift dan Tan Project di Sumatera Barat bergantung pada rencana kegiatan, persetujuan mitra, dan kesiapan pendamping. |
| Sekolah dan kurikulum | Dua belas siklus Tahun Pertama adalah rancangan tematik. Uji dengan peserta, penelaahan ahli, kurikulum operasional, dan verifikasi status penyelenggara memiliki proses keputusan tersendiri. |

| Tahap usulan | Hasil kerja | Syarat untuk melanjutkan |
| --- | --- | --- |
| 1. Siapkan landasan | Inventaris materi, status dan hak sumber, target peserta, unit prioritas, dan pembagian tanggung jawab. | Penanggung jawab dan versi rujukan tercatat. Materi prioritas memiliki lokator dan status yang bisa diperiksa. |
| 2. Buat prototipe baca dan belajar | Alur utuh dari katalog ke satu unit, contoh kegiatan, umpan balik, serta tampilan sumber dan koreksi. | Alur selesai dengan keyboard dan layar kecil. Konten dan penyimpanan berfungsi sesuai spesifikasi. Editor dan murabbi menelaah unit yang diuji. |
| 3. Uji terbatas dengan pendamping | Satu siklus yang disetujui, perangkat yang benar-benar dipakai, kegiatan setempat yang aman, dan catatan evaluasi. | Penyelenggara, kesiapan pendamping, persetujuan peserta dan wali sesuai kebutuhan, serta cara menghentikan kegiatan ditetapkan. |
| 4. Perbaiki dan pilih media berikutnya | Revisi pelajaran, hasil uji perangkat, serta keputusan mengenai web, luring, cetak, audio, atau media interaktif. | Tindak lanjut hasil uji tercatat. Media dipilih berdasarkan kebutuhan belajar, akses, biaya pemeliharaan, keamanan, dan kapasitas pendamping. |

Jalankan pemeriksaan fakultas dan Hurairah World yang ada di repositori saat perubahan menyentuh integrasi. Tambahkan uji nyata untuk rute baru, tampilan kecil dan besar, penggunaan keyboard, keterbacaan teks Arab, dan alur belajar pada perangkat yang dituju. Simpan hasil uji bersama versi yang diuji.

## Rencana percontohan dan evaluasi

An Nahl Minangkabau disebut sebagai calon lokasi awal dalam sumber. Konfirmasi mitra dan kesiapan sebelum menentukan usia, jumlah peserta, durasi, dan kalender. Uji satu siklus terlebih dahulu. Siapkan versi kegiatan yang dapat dilakukan dengan pendamping tanpa gawai. Tentukan bukti yang diperlukan sebelum kegiatan dimulai dan kumpulkan secukupnya sesuai persetujuan yang berlaku.

| Pertanyaan evaluasi | Bukti yang dapat dicatat |
| --- | --- |
| Dapatkah peserta menemukan dan menyelesaikan tugas? | Keberhasilan tugas, hambatan navigasi, bantuan yang diperlukan, dan jalur pengganti bila perangkat atau jaringan bermasalah. |
| Dapatkah peserta menjelaskan temuan? | Contoh jawaban awal dan akhir dengan tugas yang sepadan. Catat sumber yang dipakai, alasan, dan revisi setelah umpan balik. |
| Apakah murabbi dapat memandu sesi? | Durasi aktual, instruksi yang perlu diperjelas, kebutuhan alat, serta titik yang menuntut bantuan tambahan. |
| Apakah kegiatan lokal bermanfaat bagi penerima? | Masukan sukarela tentang kebutuhan, manfaat teramati, dan rekomendasi perubahan dari mitra atau penerima. |
| Apakah materi layak diterbitkan ulang? | Temuan telaah sumber, isu aksesibilitas, masalah teknis, dan catatan perlindungan peserta yang disimpan secara terbatas sesuai kebutuhan. |

Saat melaporkan hasil, catat jumlah dan karakteristik umum peserta, bentuk pendampingan, versi materi, dan keterbatasan perbandingan. Jika menampilkan persentase, sertakan jumlah pembaginya. Gunakan perubahan jawaban, penjelasan, atau keterampilan yang dapat diamati sebagai bahan perbaikan. Penilaian kadar iman, keikhlasan, atau keadaan batin berada di luar rubrik.

## Risiko operasional dan perlindungan peserta

| Risiko | Penanggung jawab usulan | Pengendalian |
| --- | --- | --- |
| Materi agama kehilangan konteks atau keliru dikutip | Editor dan penelaah bidang | Periksa edisi dan lokator, teks Arab, terjemahan, serta batas penafsiran. Catat perbedaan yang relevan. |
| Data pribadi peserta tersebar | Penanggung jawab perlindungan dan pengembang | Minimalkan data. Gunakan contoh fiktif dalam demo. Batasi akses catatan yang diperlukan, tentukan masa simpan dan prosedur penghapusan, serta jaga refleksi pribadi sebagai pilihan sukarela. |
| Aktivitas lapangan membuka risiko fisik atau sosial | Murabbi, mitra lokal, dan penanggung jawab perlindungan | Tinjau lokasi dan tingkat pengawasan, pastikan kegiatan sesuai usia dan sukarela, sediakan alternatif yang aman, dan sepakati cara menghentikan kegiatan. |
| Hak publikasi belum jelas | Editor dan penanggung jawab rilis | Catat hak untuk setiap teks terjemahan, ilustrasi, rekaman, dan aset. Untuk materi terbatas, gunakan metadata atau rujukan yang boleh dipublikasikan. |
| Hambatan perangkat dan akses | Pengembang dan perancang pembelajaran | Uji jaringan dan perangkat rendah, navigasi keyboard, pembesaran layar, dan alternatif untuk audio atau video. |
| Klaim kesiapan terlalu luas | Pemilik program dan editor | Cantumkan status berbeda untuk draf, persetujuan konten, uji teknis, dan temuan belajar. Verifikasi status penyelenggara sebelum memakai label operasional sekolah. |

## Paket serah terima

- **Untuk editor:** naskah sumber dan versi kerja, pedoman istilah, daftar status klaim, register sumber dan hak, catatan telaah, contoh halaman yang siap diperiksa, serta prosedur koreksi.
- **Untuk programmer:** peta rute dan kontrak data, aset berizin beserta kredit, unit contoh tanpa data pribadi, kriteria penerimaan, perintah build dan pengujian, catatan kompatibilitas, serta riwayat rilis dan pemulihan.
- **Untuk murabbi dan mitra lokal:** tujuan sesi, panduan kegiatan cetak atau digital, rubrik tindakan yang bisa diamati, kebutuhan tempat dan perlengkapan, serta jalur umpan balik dan penghentian kegiatan.
- **Untuk pemilik program:** daftar keputusan, pekerjaan terbuka beserta penanggung jawab, status penerbitan, batas layanan, dan kriteria untuk memutuskan kelanjutan setelah evaluasi.


## Rujukan dan pemeliharaan dokumen

1. *Kesimpulan Induk Raudhah’s Dome Sumatera* v1.0, 23 November 2026. Rujukan publik untuk Master Plan Revisi 2.0, urutan 12 tema, M0–M7, dan register temuan. [Dokumen](https://github.com/hajighozi/AL-MUDDAKIR-/blob/dd077f39f82c63e9dd5439c8c254295e881cb3a7/docs/THROWBADLY_PROJECT_CONCLUSION.md)
2. R150.45G dan R150.51N, 28 November 2026. Status naskah dan checkpoint antarcabang. [Register naskah](https://github.com/hajighozi/AL-MUDDAKIR-/blob/59f42db5589eb644268bf685c35984d218fb8066/docs/R150_45G_MASTER_BOOK_FAMILY_SOURCE_REGISTER.md) · [Checkpoint](https://github.com/hajighozi/AL-MUDDAKIR-/blob/59f42db5589eb644268bf685c35984d218fb8066/docs/R150_51N_CONTEXTUAL_COMMIT_CHECKPOINT.md)
3. R-129 dan implementasi Academy. Rujukan untuk contoh materi, status percontohan, dan katalog yang ada. [Checkpoint R-129](https://github.com/hajighozi/AL-MUDDAKIR-/blob/dd077f39f82c63e9dd5439c8c254295e881cb3a7/docs/R129_INTEGRATION_CHECKPOINT.md) · [Beranda Academy](../index.html)
4. Arah produk pada edisi ini mengikuti penempatan yang diminta untuk Throwbadly Project, tahap IQRA’ Academy untuk semua tempat, serta fokus Surau Shift dan Tan Project di Sumatera Barat. Catat perubahan keputusan bersama tanggal, versi dokumen, dan sumber saat edisi berikutnya disusun.

**Pembaruan edisi web.** Edit naskah Markdown sebagai sumber bersama. Jalankan perintah berikut dari root repositori untuk menyelaraskan halaman web dan daftar isinya.

```sh
pandoc --standalone --toc --toc-depth=2 --no-highlight \
  --template=docs/blueprint.html.template \
  --output=blueprint/index.html docs/BLUEPRINT_RAUDHAHS_DOME_SUMATERA.md
```
