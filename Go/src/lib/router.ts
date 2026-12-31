import type { LearnTab, MainView, PlaygroundFile } from '../types';

export interface ParsedRoute {
  view: MainView;
  learnTab?: LearnTab;
  lessonId?: string;
  debugId?: string;
  projectId?: string;
  sharedFiles?: PlaygroundFile[];
}

const VALID_LEARN_TABS = new Set<LearnTab>([
  'start',
  'quickstart',
  'curriculum',
  'debug',
  'projects',
  'review',
  'mastery',
]);

export function loadSharedFilesFromHash(hash: string): PlaygroundFile[] | null {
  if (!hash.startsWith('#play=')) return null;
  try {
    const b64 = decodeURIComponent(hash.slice('#play='.length));
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as PlaygroundFile[];
    if (
      Array.isArray(parsed) &&
      parsed.length > 0 &&
      typeof parsed[0].name === 'string' &&
      typeof parsed[0].content === 'string'
    ) {
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}

export function parseHashRoute(hash: string): ParsedRoute {
  if (!hash || hash === '#' || hash === '#/') {
    return { view: 'home' };
  }

  if (hash.startsWith('#play=')) {
    const sharedFiles = loadSharedFilesFromHash(hash);
    return {
      view: 'playground',
      ...(sharedFiles ? { sharedFiles } : {}),
    };
  }

  const raw = hash.replace(/^#\/?/, '').split('?')[0];
  const parts = raw.split('/').filter(Boolean).map((p) => {
    try {
      return decodeURIComponent(p);
    } catch {
      return p;
    }
  });

  if (parts.length === 0 || parts[0] === 'home') {
    return { view: 'home' };
  }

  if (parts[0] === 'playground') {
    return { view: 'playground' };
  }

  if (parts[0] === 'docs') {
    return { view: 'docs' };
  }

  if (parts[0] === 'examples') {
    return { view: 'examples' };
  }

  if (parts[0] === 'learn') {
    const sub = parts[1];
    if (!sub) {
      return { view: 'learn', learnTab: 'curriculum' };
    }
    if (sub === 'lesson' && parts[2]) {
      return { view: 'learn', learnTab: 'curriculum', lessonId: parts[2] };
    }
    if (sub === 'debug') {
      return { view: 'learn', learnTab: 'debug', ...(parts[2] ? { debugId: parts[2] } : {}) };
    }
    if (sub === 'projects') {
      return { view: 'learn', learnTab: 'projects', ...(parts[2] ? { projectId: parts[2] } : {}) };
    }
    if (VALID_LEARN_TABS.has(sub as LearnTab)) {
      return { view: 'learn', learnTab: sub as LearnTab };
    }
    return { view: 'learn', learnTab: 'curriculum' };
  }

  return { view: 'home' };
}

export function buildHashRoute(route: {
  view: MainView;
  learnTab?: LearnTab;
  lessonId?: string;
  debugId?: string;
  projectId?: string;
}): string {
  if (route.view === 'home') return '#/';
  if (route.view === 'playground') return '#/playground';
  if (route.view === 'docs') return '#/docs';
  if (route.view === 'examples') return '#/examples';

  const tab = route.learnTab ?? 'curriculum';
  if (tab === 'curriculum') {
    return route.lessonId
      ? `#/learn/lesson/${encodeURIComponent(route.lessonId)}`
      : '#/learn/curriculum';
  }
  if (tab === 'debug') {
    return route.debugId
      ? `#/learn/debug/${encodeURIComponent(route.debugId)}`
      : '#/learn/debug';
  }
  if (tab === 'projects') {
    return route.projectId
      ? `#/learn/projects/${encodeURIComponent(route.projectId)}`
      : '#/learn/projects';
  }
  return `#/learn/${tab}`;
}
