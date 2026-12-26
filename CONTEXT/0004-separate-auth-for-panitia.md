# Autentikasi Terpisah untuk Panitia di Luar Microsoft SSO

**Panitia** menggunakan sistem login terpisah dari Microsoft SSO kampus—dengan provisioning akun oleh tim teknis, proteksi password kuat + *rate limiting*/lockout, dan wajib MFA/TOTP—agar akses administratif (1 peran tunggal, dengan aksi penting wajib disetujui akun **Panitia** kedua) tidak bercampur dengan identitas mahasiswa/**Pemilih** serta pengelolaan **Periode Voting** tetap dapat berjalan meskipun layanan SSO kampus mengalami gangguan.

## Considered Options

- **Microsoft SSO dengan whitelist akun Panitia**: ditolak agar akun operasional **Panitia** terisolasi dari akun personal mahasiswa dan tidak memiliki ketergantungan tunggal pada SSO kampus saat tindakan darurat.
- **Login terpisah tanpa MFA/TOTP**: ditolak karena satu kredensial yang bocor tetap dapat menjalankan aksi biasa seperti menjeda voting, dan dua kredensial yang bocor dapat menutup voting paksa atau mempublikasikan hasil.

## Consequences

- Tim teknis perlu mengelola provisioning, setup MFA/TOTP, dan rotasi/pemulihan akses akun **Panitia** secara mandiri.
- Anggota **Panitia** yang juga mahasiswa tetap memakai akun Microsoft SSO personalnya jika menggunakan hak pilih sebagai **Pemilih**, sehingga pemisahan peran tetap bersih.
- Aksi penting, yaitu mengubah jadwal **Periode Voting**, menutup **Periode Voting** sebelum jadwal, membuka rekap **Hasil Pemilihan**, dan menerbitkannya, wajib disetujui akun **Panitia** kedua yang berbeda dan tercatat di **Audit Log**; aksi lain cukup dijalankan satu akun. Karena itu, minimal dua akun **Panitia** harus aktif dan siap saat aksi penting dibutuhkan.
- Verifikasi **Hasil Pemilihan** bersama **KPUD** berlangsung di luar sistem; sistem tidak memiliki akun **KPUD** dan hanya mencatat tindakan **Panitia** saat menerbitkan hasil.
