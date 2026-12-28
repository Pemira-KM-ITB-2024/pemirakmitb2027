import { getManifest } from "./manifest.ts";
import { validasiManifest } from "./validasi-manifest.ts";

const pesan = validasiManifest(getManifest());

if (pesan.length > 0) {
  console.error(`Manifest tidak valid:\n${pesan.join("\n")}`);
  process.exit(1);
}