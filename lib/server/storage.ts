import fs from 'fs/promises';
import path from 'path';
import { get, put } from '@vercel/blob';

const LOCAL_DATA_DIR = path.join(process.cwd(), '.data');

function useVercelBlob(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

/**
 * Dual-mode JSON persistence:
 * - Production / Vercel: Private Vercel Blob store (argstyle-store-data)
 * - Local development: gitignored .data/ directory on disk
 */
export async function readJsonStore<T>(key: string): Promise<T | null> {
  if (useVercelBlob()) {
    try {
      const result = await get(key, { access: 'private', useCache: false });
      if (!result || result.statusCode !== 200 || !result.stream) {
        return null;
      }
      const text = await new Response(result.stream).text();
      return JSON.parse(text) as T;
    } catch {
      return null;
    }
  }

  try {
    const filePath = path.join(LOCAL_DATA_DIR, key);
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function writeJsonStore<T>(key: string, data: T): Promise<void> {
  const payload = JSON.stringify(data, null, 2);

  if (useVercelBlob()) {
    await put(key, payload, {
      access: 'private',
      contentType: 'application/json',
      addRandomSuffix: false,
      allowOverwrite: true,
      cacheControlMaxAge: 0,
    });
    return;
  }

  const filePath = path.join(LOCAL_DATA_DIR, key);
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, payload, 'utf8');
}
