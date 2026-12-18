# Strict Unlinkable Ballot Storage dan Proteksi Anti-Korelasi

Untuk menjamin kerahasiaan suara dari kebocoran basis data maupun akses internal **Panitia**/DBA tanpa menanggung kompleksitas kriptografi di MVP, catatan **Status Partisipasi** dipisahkan total dari penyimpanan **Suara** tanpa relasi balik ke **Pemilih**. Setiap **Suara** (urutan preferensi untuk satu **Posisi**, lihat ADR 0006) disimpan terpecah per **Posisi** dengan UUID acak dan tanpa timestamp dalam satu transaksi database atomik bersama penandaan **Status Partisipasi** (yang juga tidak menyimpan waktu memilih, dan **Audit Log** tidak mencatat pasangan identitas **Pemilih** + timestamp pengiriman suara), sementara larangan *real count* saat voting berlangsung ditegakkan melalui pengaman aplikasi dan restriksi akses DB produksi.

## Considered Options

- **Soft separation** (relasi ke pemilih masih disimpan/di-hash di tabel suara, disembunyikan di aplikasi): ditolak karena tidak melindungi kerahasiaan jika database bocor atau diakses langsung.
- **Asymmetric Ballot Sealing** (enkripsi tiap suara dengan *public key* dan dekripsi *private key* offline setelah tutup): ditolak untuk MVP karena risiko operasional kehilangan *private key* bersifat fatal terhadap seluruh hasil pemilihan; dipertimbangkan untuk fase *Later*.
- **End-to-End Verifiable Cryptography** (blind signature / homomorphic tally): ditolak untuk MVP karena kompleksitas implementasi, audit kriptografi, dan beban UX terlalu tinggi.

## Consequences

- Sistem secara teknis tidak dapat menampilkan ulang pilihan seorang **Pemilih** setelah terkirim dan tidak dapat membatalkan **Suara** individu secara selektif.
- Meniadakan waktu memilih secara konsisten di **Status Partisipasi**, tampilan "terima kasih/sudah memilih" bagi **Pemilih** (tanpa bukti pilih lain seperti email atau dokumen), **Audit Log**, dan tabel **Suara** (serta menghindari ID sekuensial) mengurangi celah serangan korelasi waktu (*timing correlation*) maupun korelasi urutan baris.
- Tabel **Suara** dan **Pemilih** (yang memuat kolom **Status Partisipasi**, ADR 0007) tidak boleh memiliki kolom waktu otomatis (seperti `createdAt`/`updatedAt`); jika dibutuhkan grafik partisipasi per waktu, data diambil dari snapshot jumlah partisipasi agregat secara berkala di tabel terpisah tanpa identitas maupun isi pilihan.
- Log database (termasuk pgAudit, yang hanya diaktifkan untuk akun database milik manusia), log aplikasi, dan *error tracking* tidak boleh mencatat isi maupun parameter permintaan pengiriman **Surat Suara**; urutan fisik baris di database serta *backup*/WAL tetap menjadi risiko sisa yang ditangani melalui restriksi akses dan penghapusan setelah **Hasil Pemilihan** diterbitkan.
- Perlindungan anti-intip *real count* terhadap akses langsung DBA bergantung pada disiplin restriksi akses infrastruktur DB produksi selama **Periode Voting** berlangsung.
- Yang dipublikasikan hanya rekap per ronde (ADR 0006), bukan daftar urutan mentah, agar pola urutan yang unik tidak bisa dipakai sebagai bukti pilihan saat terjadi jual-beli atau paksaan suara.
