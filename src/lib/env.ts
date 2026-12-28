export interface PublicEnv {
  siteUrl: string | undefined;
  supabaseUrl: string | undefined;
  supabasePublishableKey: string | undefined;
}

export interface ServerEnv {
  supabaseSecretKey: string | undefined;
}

export type PublicEnvKey =
  | "NEXT_PUBLIC_SITE_URL"
  | "NEXT_PUBLIC_SUPABASE_URL"
  | "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY";

export type ServerEnvKey = "SUPABASE_SECRET_KEY";

export type EnvKey = PublicEnvKey | ServerEnvKey;

// Semua variabel opsional pada Tahap 1; tambahkan ke daftar ini saat Tahap 2.
export const REQUIRED_PUBLIC_ENV: readonly PublicEnvKey[] = [];
export const REQUIRED_SERVER_ENV: readonly ServerEnvKey[] = [];

const URL_ENV_KEYS: readonly PublicEnvKey[] = [
  "NEXT_PUBLIC_SITE_URL",
  "NEXT_PUBLIC_SUPABASE_URL",
];

function normalizeEnvValue(value: string | undefined): string | undefined {
  if (value === undefined) return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function readRawPublicEnv(): Record<PublicEnvKey, string | undefined> {
  // Referensi statis diperlukan agar Next.js meng-inline variabel NEXT_PUBLIC_* saat build.
  return {
    NEXT_PUBLIC_SITE_URL: normalizeEnvValue(process.env.NEXT_PUBLIC_SITE_URL),
    NEXT_PUBLIC_SUPABASE_URL: normalizeEnvValue(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
    ),
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: normalizeEnvValue(
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    ),
  };
}

function readRawServerEnv(): Record<ServerEnvKey, string | undefined> {
  if (typeof window !== "undefined") {
    throw new Error(
      "Variabel lingkungan server tidak boleh diakses dari browser.",
    );
  }

  return {
    SUPABASE_SECRET_KEY: normalizeEnvValue(
      process.env.SUPABASE_SECRET_KEY,
    ),
  };
}

function getInvalidUrlKeys(
  rawPublic: Record<PublicEnvKey, string | undefined>,
): PublicEnvKey[] {
  const invalid: PublicEnvKey[] = [];
  for (const key of URL_ENV_KEYS) {
    const value = rawPublic[key];
    if (value !== undefined && !isValidHttpUrl(value)) {
      invalid.push(key);
    }
  }
  return invalid;
}

export function getPublicEnv(): PublicEnv {
  const raw = readRawPublicEnv();
  const invalidUrls = getInvalidUrlKeys(raw);

  if (invalidUrls.length > 0) {
    throw new Error(
      `Format URL tidak valid (harus http:// atau https://): ${invalidUrls.join(", ")}.`,
    );
  }

  return {
    siteUrl: raw.NEXT_PUBLIC_SITE_URL,
    supabaseUrl: raw.NEXT_PUBLIC_SUPABASE_URL,
    supabasePublishableKey: raw.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  };
}

export function getServerEnv(): ServerEnv {
  const raw = readRawServerEnv();
  return {
    supabaseSecretKey: raw.SUPABASE_SECRET_KEY,
  };
}

export function getRequiredEnv(key: EnvKey): string {
  const value = key.startsWith("NEXT_PUBLIC_")
    ? readRawPublicEnv()[key as PublicEnvKey]
    : readRawServerEnv()[key as ServerEnvKey];

  if (value === undefined) {
    throw new Error(`Variabel lingkungan wajib belum diisi: ${key}.`);
  }

  if (
    URL_ENV_KEYS.includes(key as PublicEnvKey) &&
    !isValidHttpUrl(value)
  ) {
    throw new Error(
      `Format URL tidak valid (harus http:// atau https://): ${key}.`,
    );
  }

  return value;
}

export function validateEnv(): void {
  const rawPublic = readRawPublicEnv();
  const rawServer =
    typeof window === "undefined" ? readRawServerEnv() : undefined;

  const missing: EnvKey[] = [];
  for (const key of REQUIRED_PUBLIC_ENV) {
    if (rawPublic[key] === undefined) {
      missing.push(key);
    }
  }

  if (rawServer !== undefined) {
    for (const key of REQUIRED_SERVER_ENV) {
      if (rawServer[key] === undefined) {
        missing.push(key);
      }
    }
  }

  const invalidUrls = getInvalidUrlKeys(rawPublic);

  if (missing.length === 0 && invalidUrls.length === 0) {
    return;
  }

  const errors: string[] = [];
  if (missing.length > 0) {
    errors.push(
      `Variabel lingkungan wajib belum diisi: ${missing.join(", ")}`,
    );
  }
  if (invalidUrls.length > 0) {
    errors.push(
      `Format URL tidak valid (harus http:// atau https://): ${invalidUrls.join(", ")}`,
    );
  }

  throw new Error(`Konfigurasi lingkungan tidak valid. ${errors.join(". ")}.`);
}
