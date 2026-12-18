# Manifest Statis Pemira, Posisi, dan Kandidat di Repositori Tanpa Tabel Database

Definisi **Pemira**, **Posisi** (termasuk aturan hak pilih: **Jenjang Pemilih** dan **Kampus Pemilih**), dan **Kandidat** disimpan sebagai manifest/konfigurasi statis bersama di repositori yang dibaca oleh Backend dan Frontend—tanpa tabel relasional di database maupun CRUD di **Dashboard Panitia**—sementara database hanya menyimpan data runtime (**Pemilih**, **Periode Voting**, **Status Partisipasi**, **Suara**, **Audit Log**, dan akun **Panitia**). Pendekatan ini memangkas ruang lingkup pengembangan dan permukaan serangan **Dashboard Panitia** sekaligus memastikan validasi integritas pilihan tetap ditegakkan di Backend.

## Considered Options

- **Tabel relasional di DB + CRUD di Dashboard Panitia**: ditolak agar ruang lingkup MVP fokus pada keandalan dan keamanan inti e-voting.
- **Tabel relasional di DB diisi lewat seed repositori**: ditolak untuk menyederhanakan skema database hanya pada data transaksi dan status runtime.
- **File statis khusus di Frontend (frontend-only)**: ditolak karena Backend tidak boleh mempercayai ID **Posisi**/**Kandidat** maupun aturan **Jenjang Pemilih** yang dikirim dari klien.

## Consequences

- Setiap perubahan profil **Kandidat** atau **Posisi** memerlukan pembaruan repositori dan deploy.
- Setiap **Pemira** memakai database tersendiri yang terpisah dari **Pemira** sebelum dan sesudahnya, sehingga manifest hanya berisi satu **Pemira** dan arsip **Hasil Pemilihan** dari **Pemira** lain tidak disimpan di sistem ini.
- Integritas referensi `posisi_id` dan `kandidat_id` pada tabel runtime dijaga oleh validasi aplikasi terhadap manifest, bukan foreign key database.
- Data **Kandidat** ikut tersimpan di riwayat git, sehingga jika repositori bersifat publik, data tersebut dapat terlihat sebelum diumumkan resmi.
- Sesuai TAP 047, manifest memuat tiga jenis **Posisi** (Ketua Kabinet KM ITB, Ketua Keresidenan Multikampus KM ITB per kampus, MWA-WM ITB) dengan minimal dua **Kandidat** per **Posisi**, dan setiap **Kandidat** adalah perorangan.
- **Kotak Kosong** tidak ditulis di manifest. Sistem menambahkannya otomatis ke setiap **Posisi** dengan `id` cadangan `kotak-kosong` yang tidak boleh dipakai **Kandidat** (ADR 0006).
- **Kandidat** yang dibatalkan keabsahannya tidak dihapus dari manifest. Ia ditandai gugur dengan `id` tetap agar **Suara** yang sudah masuk tetap valid; jika gugur sebelum **Periode Voting** berjalan, ia tidak ditampilkan di **Surat Suara**.
- Manifest memuat tautan dokumen **Kandidat**, yang wajib tersedia di website sampai keabsahan **Pemira** ditetapkan (TAP 047 Pasal 26 ayat 5).
