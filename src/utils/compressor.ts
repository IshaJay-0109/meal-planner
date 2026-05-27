import LZString from 'lz-string';

export function compress(data: unknown): string {
  return LZString.compressToEncodedURIComponent(JSON.stringify(data));
}

export function decompress<T>(encoded: string): T | null {
  try {
    const json = LZString.decompressFromEncodedURIComponent(encoded);
    if (!json) return null;
    return JSON.parse(json) as T;
  } catch {
    return null;
  }
}
