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
export type Keresidenan = "ganesha" | "jatinangor" | "cirebon";

export interface Posisi {
    readonly id: string;
    readonly nama: string;
    readonly jenjang: readonly Jenjang[];
    readonly keresidenan?: Keresidenan;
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
    id: "keresidenan-ganesha",
    nama: "Ketua Keresidenan Ganesha",
    jenjang: ["sarjana"],
    keresidenan: "ganesha",
    kandidat: [
      {
        id: "ganesha-1",
        nomorUrut: 1,
        nama: "Kandidat Contoh 3",
        gugur: false,
        dokumen: [
          { judul: "Dokumen Contoh", url: "https://example.com/ganesha-1.pdf" },
        ],
      },
      {
        id: "ganesha-2",
        nomorUrut: 2,
        nama: "Kandidat Contoh 4",
        gugur: false,
        dokumen: [],
      },
    ],
  },
  {
    id: "keresidenan-jatinangor",
    nama: "Ketua Keresidenan Jatinangor",
    jenjang: ["sarjana"],
    keresidenan: "jatinangor",
    kandidat: [
      {
        id: "jatinangor-1",
        nomorUrut: 1,
        nama: "Kandidat Contoh 5",
        gugur: false,
        dokumen: [
          { judul: "Dokumen Contoh", url: "https://example.com/jatinangor-1.pdf" },
        ],
      },
      {
        id: "jatinangor-2",
        nomorUrut: 2,
        nama: "Kandidat Contoh 6",
        gugur: false,
        dokumen: [],
      },
    ],
  },
  {
    id: "keresidenan-cirebon",
    nama: "Ketua Keresidenan Cirebon",
    jenjang: ["sarjana"],
    keresidenan: "cirebon",
    kandidat: [
      {
        id: "cirebon-1",
        nomorUrut: 1,
        nama: "Kandidat Contoh 7",
        gugur: false,
        dokumen: [
          { judul: "Dokumen Contoh", url: "https://example.com/cirebon-1.pdf" },
        ],
      },
      {
        id: "cirebon-2",
        nomorUrut: 2,
        nama: "Kandidat Contoh 8",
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