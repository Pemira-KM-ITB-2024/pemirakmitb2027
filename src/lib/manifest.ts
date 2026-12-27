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