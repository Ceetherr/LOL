import type { LearnTab, TopView } from '../types';

export interface AppRoute {
  view: TopView;
  learnTab?: LearnTab;
  lessonId?: string;
  challengeId?: string;
  projectId?: string;
  isPlaygroundShare?: boolean;
}

const VALID_LEARN_TABS = new Set<LearnTab>([
  'start-here',
  'quick-start',
  'curriculum',
  'debug-lab',
  'projects',
  'review',
  'mastery',
]);

export function parseHashRoute(hash: string): AppRoute {
  const raw = hash || '';
  if (raw.startsWith('#play=')) {
    return { view: 'playground', isPlaygroundShare: true };
  }

  const normalized = raw.replace(/^#\/?/, '').split('?')[0].trim();
  if (!normalized) return { view: 'home' };

  const parts = normalized.split('/').map((p) => {
    try {
      return decodeURIComponent(p);
    } catch {
      return p;
    }
  });

  const [head, second, third] = parts;

  if (head === 'home') return { view: 'home' };
  if (head === 'playground') return { view: 'playground' };
  if (head === 'docs') return { view: 'docs' };
  if (head === 'examples') return { view: 'examples' };

  if (head === 'learn') {
    if (second && VALID_LEARN_TABS.has(second as LearnTab)) {
      const tab = second as LearnTab;
      if (tab === 'curriculum' && third) {
        return { view: 'learn', learnTab: tab, lessonId: third };
      }
      if (tab === 'debug-lab' && third) {
        return { view: 'learn', learnTab: tab, challengeId: third };
      }
      if (tab === 'projects' && third) {
        return { view: 'learn', learnTab: tab, projectId: third };
      }
      return { view: 'learn', learnTab: tab };
    }
    return { view: 'learn', learnTab: 'start-here' };
  }

  return { view: 'home' };
}

export function buildHashRoute(route: AppRoute): string {
  if (route.view === 'home') return '#/';
  if (route.view === 'playground') return '#/playground';
  if (route.view === 'docs') return '#/docs';
  if (route.view === 'examples') return '#/examples';

  const tab = route.learnTab ?? 'start-here';
  if (tab === 'curriculum' && route.lessonId) {
    return `#/learn/curriculum/${encodeURIComponent(route.lessonId)}`;
  }
  if (tab === 'debug-lab' && route.challengeId) {
    return `#/learn/debug-lab/${encodeURIComponent(route.challengeId)}`;
  }
  if (tab === 'projects' && route.projectId) {
    return `#/learn/projects/${encodeURIComponent(route.projectId)}`;
  }
  return `#/learn/${tab}`;
}
