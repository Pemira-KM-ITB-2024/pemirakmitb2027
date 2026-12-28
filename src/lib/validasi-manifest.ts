import type { Manifest } from "./manifest.ts";

export function validasiManifest(manifest: Manifest): string[] {
    const pesan: string[] = [];
    const idPosisi = new Set<string>();
    const idKandidat = new Set<string>();
    for (const posisi of manifest) {
        if(posisi.kandidat.length === 0) {
            pesan.push(`Posisi "${posisi.id}" tidak punya kandidat.`);
        }
        if(idPosisi.has(posisi.id)) {
            pesan.push(`Id posisi "${posisi.id}" ganda.`);
        }
        idPosisi.add(posisi.id);
        for (const kandidat of posisi.kandidat) {
            if(idKandidat.has(kandidat.id)) {
                pesan.push(`Id kandidat "${kandidat.id}" ganda (posisi "${posisi.id}").`);
            }
            idKandidat.add(kandidat.id);
            if(kandidat.id === "kotak-kosong"){
                pesan.push(`Posisi "${posisi.id}" memakai id kandidat "kotak-kosong".`);
            }
        }
    }
    return pesan;
}