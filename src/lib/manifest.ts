export interface Dokumen {
    readonly judul: string;
    readonly url: string;
}

export interface Kandidat {
    readonly id: string;
    readonly nomorUrut: number;
    readonly nama: string;
    readonly gugur: boolean;
    readonly dokumen: readonly Dokumen[];
}

export type Jenjang = "sarjana" | "pascasarjana";

export interface Posisi {
    readonly id: string;
    readonly nama: string;
    readonly jenjang: readonly Jenjang[];
    readonly kandidat: readonly Kandidat[];
}

export type Manifest = readonly Posisi[];

const manifest: Manifest = [
  {
    id: "k3m",
    nama: "Ketua Kabinet KM ITB",
    jenjang: ["sarjana"],
    kandidat: [
      {
        id: "k3m-1",
        nomorUrut: 1,
        nama: "Kandidat Contoh 1",
        gugur: false,
        dokumen: [
          { judul: "Dokumen Contoh", url: "https://example.com/k3m-1.pdf" },
        ],
      },
      {
        id: "k3m-2",
        nomorUrut: 2,
        nama: "Kandidat Contoh 2",
        gugur: false,
        dokumen: [],
      },
    ],
  },
  {
    id: "mwa-wm",
    nama: "MWA-WM ITB",
    jenjang: ["sarjana", "pascasarjana"],
    kandidat: [
      {
        id: "mwa-1",
        nomorUrut: 1,
        nama: "Kandidat Contoh 9",
        gugur: false,
        dokumen: [
          { judul: "Dokumen Contoh", url: "https://example.com/mwa-1.pdf" },
        ],
      },
      {
        id: "mwa-2",
        nomorUrut: 2,
        nama: "Kandidat Contoh 10",
        gugur: false,
        dokumen: [],
      },
    ],
  },
];

export function getManifest(): Manifest {
    return manifest;
}