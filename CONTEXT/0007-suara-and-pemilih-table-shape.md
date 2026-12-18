# Bentuk Tabel Suara dan Pemilih: Urutan sebagai Array dan Hak Pilih dari Jenjang serta Keresidenan

Database menyimpan dua tabel untuk pemungutan suara, `suara` dan `pemilih`, tanpa kolom yang saling menunjuk. Tidak ada tabel `kandidat` (ADR 0005) dan tidak ada tabel pecahan per peringkat.

## Tabel `suara`

Satu baris untuk setiap **Suara**, yaitu urutan preferensi satu **Pemilih** pada satu **Posisi**. Urutan disimpan sebagai array id opsi di dalam baris yang sama.

| kolom | tipe | isi |
|---|---|---|
| `id` | `uuid` | UUID acak, dibuat backend (bukan urutan angka) |
| `posisi_id` | `text` | id **Posisi** dari manifest, misalnya `k3m`, `keresidenan-ganesha`, `mwa-wm` |
| `urutan` | `text[]` | id opsi dari pilihan pertama ke terakhir, misalnya `["k3m-2","k3m-1","kotak-kosong"]` |

Contoh isi untuk satu **Surat Suara** pemilih sarjana kampus Ganesha (tiga baris, `id` aslinya UUID penuh):

| id | posisi_id | urutan |
|---|---|---|
| 9f3a… | k3m | `["k3m-2","k3m-1","kotak-kosong"]` |
| c71b… | keresidenan-ganesha | `["kotak-kosong"]` |
| 2d88… | mwa-wm | `["mwa-1","mwa-3"]` |

## Tabel `pemilih`

Satu baris untuk setiap mahasiswa yang pernah lolos verifikasi SSO (ADR 0003). Kolom `has_voted` adalah **Status Partisipasi**.

| kolom | tipe | isi |
|---|---|---|
| `oid` | `text` (kunci utama) | id unik akun Microsoft pemilih |
| `jenjang` | `text` | `sarjana` atau `pascasarjana`, dari digit pertama NIM (awalan `1` = `sarjana`) |
| `keresidenan` | `text`, boleh kosong | `ganesha`, `jatinangor`, atau `cirebon` (sama dengan **Kampus Pemilih** di GLOSSARY). Terisi hanya untuk `sarjana` |
| `has_voted` | `boolean` | `false` saat login pertama, `true` setelah **Surat Suara** terkirim |

Dua batasan di database menjaga konsistensi kolom:

```sql
CHECK (jenjang IN ('sarjana','pascasarjana'))
CHECK (keresidenan IS NULL OR keresidenan IN ('ganesha','jatinangor','cirebon'))
CHECK (
  (jenjang = 'sarjana'      AND keresidenan IS NOT NULL) OR
  (jenjang = 'pascasarjana' AND keresidenan IS NULL)
)
```

## Alur submit

Backend menulis semua baris `suara` milik satu **Surat Suara** dan menandai `has_voted` dalam satu transaksi atomik (ADR 0001):

1. `UPDATE pemilih SET has_voted = true WHERE oid = $1 AND has_voted = false`. Jika yang berubah 0 baris, **Pemilih** sudah memilih dan transaksi dibatalkan.
2. Jika 1 baris, backend menulis satu baris `suara` per **Posisi**.

Dua pengiriman bersamaan dari satu akun tidak bisa lolos keduanya. Tabel `suara` tidak punya kolom pemilih, kolom waktu, maupun kunci asing, dan tabel `pemilih` tidak punya kolom yang menunjuk ke `suara`.

## Considered Options

- **Tabel `kandidat` di database** (jenis, kampus, nomor urut, nama) sebagai target kunci asing: ditolak karena bertentangan dengan ADR 0005. Integritas `posisi_id` dan id opsi dijaga validasi backend terhadap manifest.
- **Kotak Kosong sebagai baris dengan `nomor_urut = 0`**: ditolak. **Kotak Kosong** memakai id cadangan `kotak-kosong` yang ditambahkan otomatis sistem (ADR 0005 dan 0006), sehingga tidak ada aturan "nomor 0" yang bisa salah input.
- **Satu baris per peringkat** (`suara_pilihan`: `kertas_id`, `peringkat`, `opsi_id`): ditolak karena memerlukan `kertas_id` untuk mengelompokkan baris dan menambah baris tanpa manfaat. Satu baris berisi satu urutan utuh sudah cukup untuk perhitungan *instant runoff* (ADR 0006).
- **Tabel terpisah untuk Status Partisipasi di luar `pemilih`**: ditolak. Satu kolom `has_voted` cukup, selama `pemilih` dan `suara` tidak saling menunjuk.
- **Menyimpan NIM atau email di `pemilih`**: ditolak untuk meminimalkan data pribadi. `jenjang` dihitung dari NIM saat login lalu disimpan, sehingga NIM tidak perlu disimpan.
- **Status memilih per Posisi**: ditolak karena **Surat Suara** dikirim sekali dan atomik untuk semua **Posisi**.

## Consequences

- Satu **Pemilih** menghasilkan satu baris per **Posisi** yang menjadi haknya. Pemilih `sarjana` menghasilkan tiga baris (Ketua Kabinet KM ITB, Ketua Keresidenan Multikampus di kampusnya, MWA-WM ITB), pemilih `pascasarjana` satu baris (MWA-WM ITB). Untuk ±10.000 **Pemilih**, tabel `suara` berisi sekitar 30.000 baris.
- Hak pilih ditentukan oleh `pemilih`. **Posisi** `k3m` hanya diterima jika `jenjang = 'sarjana'`, **Posisi** `keresidenan-X` hanya jika `keresidenan = X`, dan `mwa-wm` untuk semua **Pemilih**. Surat suara yang ditampilkan juga disusun dari kolom ini.
- Sebelum menulis, backend memeriksa bahwa `posisi_id` adalah hak **Pemilih**, setiap id di `urutan` ada di **Posisi** itu atau bernilai `kotak-kosong`, dan tidak ada id ganda. Backend tidak mempercayai nilai dari klien.
- Perhitungan membaca semua `urutan` dengan `posisi_id` yang sama, lalu menjalankan eliminasi per ronde di kode. Elemen pertama dihitung di ronde 1. Setelah suatu opsi tereliminasi, suara berpindah ke elemen berikutnya yang belum tereliminasi. Suara yang kehabisan elemen berhenti dihitung di ronde itu.
- Panitia dapat memantau partisipasi per `jenjang` dan per `keresidenan` dari `pemilih` tanpa membuka isi suara. Rekap per ronde di keresidenan dengan pemilih sedikit, seperti Cirebon, lebih mudah dikaitkan ke orang tertentu. Ini akibat aturan hak pilih TAP 047, bukan akibat kolomnya.
- Isi `urutan` terbaca langsung oleh siapa pun yang punya akses database produksi. Perlindungannya adalah restriksi akses selama **Periode Voting** (ADR 0001), bukan enkripsi.
- Tabel `suara` dan `pemilih` tidak boleh mendapat kolom waktu otomatis (`createdAt`/`updatedAt`) maupun id berurutan. Urutan mentah tidak dipublikasikan, hanya rekap per ronde (ADR 0001 dan 0006).
- Penamaan **Posisi** untuk perwakilan mahasiswa di MWA adalah `mwa-wm` (MWA-WM ITB).
- Tabel runtime lain (**Periode Voting**, **Audit Log**, akun **Panitia**) tidak diatur di sini dan mengikuti ADR 0001 dan 0004.

## Belum diputuskan

- **Sumber nilai `keresidenan`**. NIM tidak memuat kampus. Pilihannya (pemetaan prodi + angkatan, daftar NIM per kampus dari **Panitia**/DTI, atau DPT) masih terbuka di ADR 0003. Kolomnya siap, tetapi cara mengisinya harus diputuskan dengan **KPUD**/**Panitia** sebelum fase voting.
- **Pemblokiran mahasiswa pertukaran** (Pasal 37 ayat 2e) belum punya kolom maupun sumber data (ADR 0003).
- Boleh atau tidaknya `urutan` kosong, atau harus berisi semua opsi, bergantung pada ketentuan suara sah (ADR 0006). Sampai diputuskan, backend tidak menolak urutan yang tidak lengkap.
