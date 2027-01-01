export interface WorkspaceFile {
  id: string;
  name: string;
  code: string;
}

export interface SharedWorkspace {
  files: WorkspaceFile[];
  activeFileId: string;
  presetId?: string;
}

const HASH_PREFIX = '#ws=';

function toBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(encoded: string): string {
  const padded = encoded.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  const binary = atob(padded + '='.repeat(padLen));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeWorkspaceToHash(ws: SharedWorkspace): string {
  const payload = JSON.stringify({
    f: ws.files.map((f) => [f.name, f.code]),
    a: ws.files.findIndex((f) => f.id === ws.activeFileId),
    p: ws.presetId || '',
  });
  return `${HASH_PREFIX}${toBase64Url(payload)}`;
}

export function decodeWorkspaceFromHash(hash: string): SharedWorkspace | null {
  if (!hash || !hash.startsWith(HASH_PREFIX)) return null;
  try {
    const raw = fromBase64Url(hash.slice(HASH_PREFIX.length));
    const parsed = JSON.parse(raw) as { f?: Array<[string, string]>; a?: number; p?: string };
    if (!Array.isArray(parsed.f) || parsed.f.length === 0) return null;
    const files: WorkspaceFile[] = parsed.f
      .filter((entry) => Array.isArray(entry) && typeof entry[0] === 'string' && typeof entry[1] === 'string')
      .map(([name, code], idx) => ({
        id: `shared-${idx}-${Date.now()}`,
        name: name.trim() || `file${idx + 1}.blood`,
        code,
      }));
    if (files.length === 0) return null;
    const activeIdx = typeof parsed.a === 'number' && parsed.a >= 0 && parsed.a < files.length ? parsed.a : 0;
    return {
      files,
      activeFileId: files[activeIdx].id,
      presetId: parsed.p || undefined,
    };
  } catch {
    return null;
  }
}

export function buildShareUrl(ws: SharedWorkspace): string {
  const hash = encodeWorkspaceToHash(ws);
  const url = `${window.location.origin}${window.location.pathname}${window.location.search}${hash}`;
  window.history.replaceState(null, '', hash);
  return url;
}

/** Combine multiple workspace files with exact line offsets so diagnostics map back to the right file */
export interface CombinedWorkspace {
  source: string;
  ranges: Array<{ fileId: string; name: string; startLine: number; endLine: number }>;
}

export function combineWorkspaceFiles(files: WorkspaceFile[]): CombinedWorkspace {
  const ranges: CombinedWorkspace['ranges'] = [];
  const chunks: string[] = [];
  let cursor = 1;

  for (const file of files) {
    const lineCount = file.code.split('\n').length;
    ranges.push({
      fileId: file.id,
      name: file.name,
      startLine: cursor,
      endLine: cursor + lineCount - 1,
    });
    chunks.push(file.code);
    cursor += lineCount;
  }

  return {
    source: chunks.join('\n'),
    ranges,
  };
}
