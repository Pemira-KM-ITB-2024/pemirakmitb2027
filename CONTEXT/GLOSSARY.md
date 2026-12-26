# E-Voting Pemira KM ITB

Sistem pemilihan raya elektronik tingkat universitas untuk memilih pimpinan lembaga kemahasiswaan secara rahasia, teraudit, dan sesuai hak pilih mahasiswa. Aturan pemilihan mengikuti TAP Kongres KM ITB No. 047/2026 tentang Tata Cara Pemilu Raya KM ITB 2026/2027.

## Language

### Pemilihan & Surat Suara

**Pemira**:
Satu siklus penyelenggaraan Pemilihan Raya tingkat universitas (dalam TAP disebut Pemilu Raya KM ITB) yang memiliki **Periode Voting**, daftar **Posisi**, **Kandidat**, dan **Hasil Pemilihan** tersendiri.
_Avoid_: Event, election, periode, pemilihan umum

**Periode Voting**:
Rentang waktu resmi bagi **Pemilih** untuk mengirimkan **Surat Suara** dalam suatu **Pemira** dengan siklus status `Draft`, `Terjadwal`, `Berlangsung`, `Dijeda`, `Ditutup`, dan `Dipublikasikan`, yang berjalan sesuai jadwal dengan intervensi darurat oleh **Panitia** serta tidak dapat dibuka kembali setelah `Ditutup`.
_Avoid_: Sesi, jadwal, window voting

**Posisi**:
Jabatan yang diperebutkan dalam suatu **Pemira**, yaitu Ketua Kabinet KM ITB, Ketua Keresidenan Multikampus KM ITB (per kampus multikampus), dan MWA-WM ITB. Setiap Posisi memiliki aturan hak pilih tersendiri berdasarkan **Jenjang Pemilih** dan, khusus Ketua Keresidenan Multikampus, **Kampus Pemilih**; selalu menyertakan **Kotak Kosong**; memiliki minimal dua **Kandidat**; dan dihitung secara preferensial (*instant runoff*).
_Avoid_: Jabatan, kategori, kursi, dapil

**Kandidat**:
Mahasiswa S1 perorangan yang lolos verifikasi dan ditetapkan **Kongres KM ITB** sebagai pilihan resmi pada sebuah **Posisi** dalam **Pemira**. Kandidat yang dibatalkan keabsahannya ditandai gugur tanpa mengubah identitasnya.
_Avoid_: Calon, peserta, kontestan, pasangan calon

**Kotak Kosong**:
Opsi wajib pada setiap **Posisi** yang dapat diurutkan **Pemilih** seperti **Kandidat**. Jika Kotak Kosong memperoleh suara terbanyak, **Kongres KM ITB** berhak mengadakan referendum.
_Avoid_: Abstain, golput, blank vote

**Surat Suara**:
Satu paket **Suara** milik **Pemilih** untuk seluruh **Posisi** yang menjadi hak pilihnya dalam sebuah **Pemira**, dikirimkan secara atomik satu kali, bersifat final, dan tidak dapat dikaitkan kembali dengan identitas **Pemilih**.
_Avoid_: Ballot, vote, formulir voting

**Suara**:
Urutan preferensi **Kandidat** dan **Kotak Kosong** untuk satu **Posisi** yang berasal dari sebuah **Surat Suara**. Urutan boleh tidak lengkap; suara yang kehabisan preferensi berhenti dihitung pada ronde itu. Ketentuan suara sah ditetapkan **Panitia**.
_Avoid_: Pilihan, vote, coblosan

### Aktor & Partisipasi

**Jenjang Pemilih**:
Klasifikasi biner tingkat pendidikan **Pemilih** berdasarkan digit pertama NIM, yaitu Sarjana (NIM diawali `1`, Anggota KM ITB, berhak memilih Ketua Kabinet KM ITB, Ketua Keresidenan Multikampus di kampusnya, dan MWA-WM ITB) atau Pascasarjana (NIM diawali selain `1`, hanya berhak memilih MWA-WM ITB).
_Avoid_: Role pemilih, dapil, fakultas, kategori mahasiswa

**Kampus Pemilih**:
Kampus multikampus ITB tempat **Pemilih** Sarjana beraktivitas akademik, yang menentukan hak pilih Ketua Keresidenan Multikampus. Disimpan di kolom `keresidenan` pada tabel `pemilih` (ADR 0007) dengan nilai `ganesha`, `jatinangor`, atau `cirebon`; keduanya merujuk hal yang sama. Sumber datanya belum diputuskan (lihat ADR 0003).
_Avoid_: Regional, lokasi, domisili

**Pemilih**:
Mahasiswa ITB, bukan mahasiswa pertukaran, yang terverifikasi melalui akun Microsoft kampus berformat `[angka]@mahasiswa.itb.ac.id` dan teridentifikasi **Jenjang Pemilih**-nya dari NIM tersebut sehingga berhak mengirimkan satu **Surat Suara** dalam suatu **Pemira**.
_Avoid_: User, pengguna, akun, voter, DPT

**Status Partisipasi**:
Catatan biner bahwa seorang **Pemilih** telah menggunakan hak pilihnya dalam sebuah **Pemira**, tanpa menyimpan waktu memilih maupun keterkaitan dengan isi **Surat Suara**.
_Avoid_: Riwayat pilih, log voting, absensi suara

**Panitia**:
Pengelola internal **Pemira** dengan autentikasi terpisah dan satu tingkat kewenangan (aksi penting wajib disetujui akun **Panitia** kedua) untuk mengendalikan **Periode Voting**, memantau **Status Partisipasi**, memeriksa **Audit Log**, dan menerbitkan **Hasil Pemilihan** setelah diverifikasi bersama **KPUD**.
_Avoid_: Admin, operator, superadmin, pengurus

**Dashboard Panitia**:
Halaman khusus **Panitia** yang diakses dengan autentikasi terpisah untuk menjalankan seluruh kewenangan **Panitia** dalam **Pemira**.
_Avoid_: Admin Panel, admin dashboard, CMS

**KPUD**:
Komisi Pemilihan Umum dan Demokrasi, komisi pada **Kongres KM ITB** yang menyelenggarakan, melaksanakan, dan mengawasi **Pemira** dengan dibantu **Panitia**, serta turut memverifikasi **Hasil Pemilihan** sebelum diterbitkan.
_Avoid_: KPU, komisi, pengawas

**Kongres KM ITB**:
Lembaga legislatif KM ITB yang menetapkan **Kandidat**, menyaksikan perhitungan, mengesahkan keabsahan **Pemira** dalam Sidang Paripurna, serta memutuskan kasus seri, **Kotak Kosong** unggul, dan kondisi khusus lainnya.
_Avoid_: DPR, senat, legislatif

**Publik**:
Siapa pun yang mengakses portal **Pemira** tanpa autentikasi untuk melihat informasi umum, lini masa, serta **Hasil Pemilihan** setelah resmi diterbitkan.
_Avoid_: Guest, pengunjung, anonim

### Hasil & Pengawasan

**Hasil Pemilihan**:
Rekapitulasi resmi perhitungan preferensial per ronde untuk tiap **Posisi** dalam suatu **Pemira**. Perhitungan dilakukan setelah **Periode Voting** ditutup dan seluruh laporan pelanggaran ditindaklanjuti, disaksikan perwakilan **Kongres KM ITB** dan para **Kandidat**, lalu diverifikasi **Panitia** bersama **KPUD**. Hasil diumumkan kepada **Publik** paling lambat 48 jam setelah perhitungan dan disahkan dalam Sidang Paripurna **Kongres KM ITB**.
_Avoid_: Real count, live count, rekap sementara

**Audit Log**:
Catatan kronologis permanen (*append-only*) atas tindakan **Panitia** di **Dashboard Panitia** yang mengubah sesuatu dalam penyelenggaraan **Pemira** (termasuk persetujuan aksi penting dan pembukaan rekap **Hasil Pemilihan**), tanpa mencatat pengecekan biasa seperti memantau **Status Partisipasi**, dan tanpa pernah merekam isi pilihan **Surat Suara** maupun data **Pemilih**.
_Avoid_: Activity log, history, riwayat aktivitas
