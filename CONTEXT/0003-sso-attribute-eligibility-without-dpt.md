# Validasi Hak Pilih Berbasis Email NIM Microsoft SSO Tanpa DPT

Untuk menghilangkan ketergantungan operasional pada ketersediaan data Daftar Pemilih Tetap (DPT) dari pihak kampus menjelang hari-H, hak pilih pada MVP ditentukan sepenuhnya melalui autentikasi Microsoft SSO kampus: hanya akun berformat `[angka]@mahasiswa.itb.ac.id` (bagian sebelum `@` seluruhnya angka NIM) yang dapat memilih, dan **Jenjang Pemilih** ditentukan secara biner dari digit pertama NIM tersebut (diawali `1` = Sarjana, memilih Ketua Kabinet KM ITB, Ketua Keresidenan Multikampus di kampusnya, dan MWA-WM ITB; diawali selain `1` = Pascasarjana, hanya memilih MWA-WM ITB), tanpa fitur unggah DPT maupun daftar blokir manual di **Dashboard Panitia**.

## Considered Options

- **Whitelist DPT + Microsoft SSO**: ditolak untuk MVP karena perolehan data DPT resmi dari kampus belum pasti dan berisiko menghambat peluncuran.
- **Dual-Mode (`DPT_WHITELIST` + fallback `SSO_ATRIBUT`)**: ditolak untuk MVP agar model domain, alur **Dashboard Panitia**, dan pengujian tetap sederhana dan fokus pada satu sumber kebenaran.

## Consequences

- Entitas **Pemilih** tercatat secara otomatis saat mahasiswa pertama kali lolos verifikasi SSO dengan kunci unik Microsoft `oid` dan **Status Partisipasi** awal belum memilih (`has_voted = false`); mahasiswa yang belum pernah login tidak tercatat sama sekali.
- Format email NIM tidak membedakan mahasiswa aktif, cuti, maupun alumni; mahasiswa cuti yang masih dapat login SSO tetap dapat memilih, sedangkan penyaringan alumni bergantung penuh pada penonaktifan akun di direktori Microsoft Entra ID kampus (dependency eksternal ke DTI ITB).
- Akun `@mahasiswa.itb.ac.id` yang bagian sebelum `@`-nya tidak seluruhnya angka ditolak dan tidak dapat memilih; karena tidak ada daftar manual, akun tersebut tidak memiliki jalur koreksi.
- Sistem tidak memiliki angka penyebut DPT maupun estimasi populasi, sehingga partisipasi hanya ditampilkan sebagai jumlah **Pemilih** yang sudah memilih tanpa persentase *turnout*.

## Belum diputuskan (TAP 047/2026)

TAP 047 menambah dua syarat hak pilih yang belum bisa dipenuhi aturan ini:

- **Kampus Pemilih** untuk Ketua Keresidenan Multikampus (Pasal 37 ayat 2c), sedangkan digit pertama NIM tidak memuat kampus. Pasal 30 ayat 3 menempatkan angkatan 2026 dari semua fakultas di zona Jatinangor, jadi penentuan kampus perlu memperhitungkan angkatan, bukan hanya prodi.
- Mahasiswa pertukaran tidak boleh memilih (Pasal 37 ayat 2e).

TAP juga menugaskan **Panitia** "melakukan pendataan daftar Pemilih berdasarkan data mahasiswa" (Pasal 4 ayat 2 poin 8).

Opsi yang perlu dipilih bersama **KPUD**/**Panitia**:

- **Pemetaan NIM ke kampus** (kode prodi/fakultas + angkatan) ditambah daftar NIM pertukaran yang diblokir. Tetap tanpa DPT, tetapi menambah daftar manual kecil, berlawanan dengan keputusan "tanpa daftar blokir manual" di atas.
- **Daftar NIM per kampus dan daftar pertukaran** dari **Panitia**/DTI (DPT parsial).
- **Whitelist DPT penuh**, yaitu opsi yang sebelumnya ditolak.
