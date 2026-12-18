# AGENTS.md — Website Pemira KM ITB 2026/2027

## Konteks proyek
Semua konteks ada di folder `CONTEXT/`. Baca sebelum mengubah desain:
- `CONTEXT/GLOSSARY.md`: istilah domain (Posisi, Kandidat, Surat Suara, dst.). Pakai istilah yang sama di kode dan UI.
- `CONTEXT/0001` sampai `0007-*.md`: keputusan desain (ADR). Jika perubahan bertentangan dengan ADR, tanyakan dulu, jangan menyimpang diam-diam.
- `CONTEXT/TAP 047 ... .pdf`: aturan resmi Pemilu Raya (sumber aturan hak pilih, metode preferensial, dan perhitungan).

## Teknis
- Next.js 16 (App Router, folder `src/`), TypeScript, Tailwind 4, Supabase (`@supabase/supabase-js`), deploy ke Vercel.
- `cacheComponents` dan `partialPrefetching` aktif di `next.config.ts`.
- Perintah: `npm run dev`, `npm run build`, `npm start`, `npm run lint`. Belum ada tes.
- Tahap sekarang: website informasi (rilis 18 Jan 2027). E-voting menyusul, code freeze 14 Feb 2027.
- Nilai rahasia hanya di `.env.local` (di-ignore git). Nama variabel ditulis di `.env.example`.

## Keputusan desain yang wajib diikuti
- Posisi dan kandidat disimpan sebagai manifest statis di repo, tanpa tabel `kandidat` (ADR 0005). Kotak kosong memakai id `kotak-kosong` dan ditambahkan otomatis.
- Tabel `suara`: `id` (UUID acak), `posisi_id`, `urutan` (`text[]`). Tabel `pemilih`: `oid`, `jenjang`, `keresidenan`, `has_voted`. Tanpa kolom waktu dan tanpa kolom yang menghubungkan keduanya (ADR 0001 dan 0007).
- Suara preferensial (instant runoff) dengan kotak kosong (ADR 0006).
- Jangan percaya input dari klien. Backend memvalidasi posisi dan id opsi terhadap manifest serta hak pilih dari tabel `pemilih`.
- Jangan mencatat isi atau parameter pengiriman suara di log mana pun.

## Aturan kerja
- Jawaban, komentar, dan teks UI memakai Bahasa Indonesia.
- Tulis posisi sebagai "MWA-WM".
- Jaga struktur tetap minimal, tidak berlebih.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
