import test from "node:test";
import assert from "node:assert/strict";
import { getManifest } from "./manifest.ts";
import type { Kandidat, Posisi } from "./manifest.ts";
import { validasiManifest } from "./validasi-manifest.ts";

function buatKandidat(id: string): Kandidat {
  return { id, nomorUrut: 1, nama: "Kandidat Uji", gugur: false, dokumen: [] };
}

function buatPosisi(id: string, kandidat: Kandidat[]): Posisi {
  return { id, nama: "Posisi Uji", jenjang: ["sarjana"], kandidat };
}

test("manifest yang benar lolos", () => {
  assert.deepEqual(validasiManifest(getManifest()), []);
});

test("posisi tanpa kandidat dilaporkan", () => {
  const hasil = validasiManifest([buatPosisi("k3m", [])]);

  assert.deepEqual(hasil, ['Posisi "k3m" tidak punya kandidat.']);
});

test("id posisi ganda dilaporkan", () => {
  const hasil = validasiManifest([
    buatPosisi("k3m", [buatKandidat("k3m-1")]),
    buatPosisi("k3m", [buatKandidat("k3m-2")]),
  ]);

  assert.deepEqual(hasil, ['Id posisi "k3m" ganda.']);
});

test("id kandidat ganda di posisi berbeda dilaporkan", () => {
  const hasil = validasiManifest([
    buatPosisi("k3m", [buatKandidat("k3m-1")]),
    buatPosisi("mwa-wm", [buatKandidat("k3m-1")]),
  ]);

  assert.deepEqual(hasil, ['Id kandidat "k3m-1" ganda (posisi "mwa-wm").']);
});

test("id kandidat kotak-kosong dilaporkan", () => {
  const hasil = validasiManifest([
    buatPosisi("k3m", [buatKandidat("kotak-kosong")]),
  ]);

  assert.deepEqual(hasil, [
    'Posisi "k3m" memakai id kandidat "kotak-kosong".',
  ]);
});