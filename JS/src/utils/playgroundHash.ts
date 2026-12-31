import type { PlaygroundFile } from '../types';

export function encodeFilesToHash(files: PlaygroundFile[]): string {
  try {
    const json = JSON.stringify(files);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach((b) => {
      bin += String.fromCharCode(b);
    });
    return `#play=${encodeURIComponent(btoa(bin))}`;
  } catch {
    return '';
  }
}

export function decodeFilesFromHash(): PlaygroundFile[] | null {
  try {
    const hash = window.location.hash;
    if (!hash.startsWith('#play=')) return null;
    const raw = decodeURIComponent(hash.slice(6));
    const bin = atob(raw);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    const parsed = JSON.parse(new TextDecoder().decode(bytes)) as unknown;
    if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0]?.content === 'string') {
      return parsed as PlaygroundFile[];
    }
    return null;
  } catch {
    return null;
  }
}
