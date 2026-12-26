# Surat Suara Preferensial (Instant Runoff) dengan Kotak Kosong

TAP Kongres KM ITB No. 047/2026 Pasal 38–39 mewajibkan metode preferensial (*instant runoff*) dengan opsi **Kotak Kosong**. Karena itu, setiap **Suara** menyimpan urutan preferensi **Kandidat** dan **Kotak Kosong** untuk satu **Posisi**, dan urutannya boleh tidak lengkap. **Hasil Pemilihan** dihitung sistem per ronde setelah **Periode Voting** ditutup:

- Opsi dengan suara paling sedikit dieliminasi. Jika beberapa opsi seri di posisi terbawah, semuanya dieliminasi.
- Suara opsi yang tereliminasi dialihkan ke preferensi berikutnya. Suara tanpa preferensi lanjutan berhenti di ronde itu.
- Opsi yang mencapai 50% + 1 suara dinyatakan terpilih.
- Kasus seri diserahkan ke **Kongres KM ITB**. Jika **Kotak Kosong** memperoleh suara terbanyak, **Kongres KM ITB** berhak mengadakan referendum.

## Considered Options

- **Satu pilihan per Posisi (suara terbanyak)**: ditolak karena bertentangan dengan TAP 047 Pasal 38 ayat 2b.
- **Kotak Kosong sebagai Kandidat di manifest**: ditolak agar manifest hanya berisi **Kandidat** resmi. **Kotak Kosong** ditambahkan otomatis oleh sistem ke setiap **Posisi** dengan `id` cadangan `kotak-kosong` (ADR 0005).
- **Hitung manual oleh Panitia dari ekspor data**: ditolak karena rawan salah hitung pada banyak ronde. Sistem yang menghitung; **Panitia** dan saksi memeriksa rekap per ronde.

## Consequences

- Satu baris **Suara** berisi urutan `id` opsi untuk satu **Posisi**. Backend memastikan setiap `id` ada di **Posisi** itu (termasuk `kotak-kosong`) dan tidak ada `id` ganda.
- Perhitungan bersifat deterministik: input yang sama selalu menghasilkan rekap yang sama. Perhitungan diuji dengan kasus contoh: eliminasi biasa, seri di posisi terbawah, suara kehabisan preferensi, **Kotak Kosong** unggul, dan **Kandidat** gugur.
- Rekap per ronde ditampilkan ke saksi saat perhitungan (Pasal 39 ayat 4) dan ke **Publik** setelah diterbitkan. Daftar urutan mentah tidak dipublikasikan (ADR 0001).
- Hasil bisa berakhir tanpa pemenang, misalnya karena seri atau **Kotak Kosong** unggul. Sistem menandai kondisi itu dan tidak memilih pemenang sendiri.
- Perhitungan baru dibuka setelah **Periode Voting** `Ditutup` dan seluruh laporan pelanggaran ditindaklanjuti (Pasal 39 ayat 3). Hasil wajib diumumkan paling lambat 48 jam setelah perhitungan (Pasal 39 ayat 5).
- Asumsi sementara: **Kandidat** gugur (ADR 0005) dianggap tereliminasi sebelum ronde pertama, dan suaranya dialihkan ke preferensi berikutnya.

## Belum diputuskan (tanya KPUD/Panitia)

- "50% + 1" dihitung dari total suara sah, atau dari suara yang masih aktif di ronde itu?
- Apakah **Kotak Kosong** ikut dieliminasi seperti **Kandidat**?
- Apa ketentuan suara sah (Pasal 4 ayat 2 poin 16)? Wajib mengurutkan semua opsi, cukup pilihan pertama, atau boleh mengosongkan satu **Posisi**?
- Apakah asumsi tentang **Kandidat** gugur di atas disetujui?
