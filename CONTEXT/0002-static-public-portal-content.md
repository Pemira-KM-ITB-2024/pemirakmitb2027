# Konten Portal Informasi, FAQ, dan Lini Masa Bersifat Statis Tanpa CMS

Halaman Informasi Umum, FAQ, dan Lini Masa/Rundown dikelola secara statis langsung di kode/repositori alih-alih membangun fitur CRUD/CMS di **Dashboard Panitia**, agar seluruh fokus engineering pada MVP diarahkan penuh ke keamanan, privasi suara, dan kestabilan performa e-voting untuk ±10.000 pemilih.

## Considered Options

- **CRUD konten terstruktur di Dashboard Panitia**: ditolak untuk MVP karena menambah ruang lingkup, permukaan serangan, dan beban pemeliharaan di luar jalur kritis e-voting.

## Consequences

- Setiap pembaruan teks Informasi Umum, FAQ, atau Lini Masa selama masa **Pemira** memerlukan pembaruan kode/deploy oleh tim developer, bukan perubahan mandiri oleh **Panitia** lewat **Dashboard Panitia**.
