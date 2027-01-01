/* Blood — Learn Out Loud Service Worker (offline-first, versioned cache) */
const CACHE_NAME = 'blood-lol-v1';

const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.svg',
  './favicon-32x32.png',
  './favicon-192x192.png',
  './apple-touch-icon.png',
  './pwa-192x192.png',
  './pwa-512x512.png',
  './pwa-maskable-512x512.png',
];

function extractUrls(text, regex) {
  const urls = new Set();
  let match;
  while ((match = regex.exec(text)) !== null) {
    const raw = match[1];
    if (!raw || raw.startsWith('data:') || raw.startsWith('http://') || raw.startsWith('https://')) {
      continue;
    }
    urls.add(raw);
  }
  return Array.from(urls);
}

async function precacheAppAndFonts(cache) {
  // 1. Cache static shell items individually so optional assets never abort install
  await Promise.allSettled(
    APP_SHELL.map(async (url) => {
      try {
        const res = await fetch(url, { cache: 'reload' });
        if (res.ok) await cache.put(url, res);
      } catch {
        // ignore offline/missing individual asset
      }
    })
  );

  // 2. Parse built index.html for hashed /assets/*.js and *.css bundles, then parse CSS for @fontsource .woff2 fonts
  try {
    const htmlRes = await fetch('./index.html', { cache: 'reload' });
    if (!htmlRes.ok) return;
    const html = await htmlRes.clone().text();
    await cache.put('./index.html', htmlRes);

    const assetUrls = extractUrls(
      html,
      /(?:src|href)=["']((?:\.\/|\/)?assets\/[^"'?#]+\.(?:js|css|woff2?))(?:\?[^"']*)?["']/gi
    );

    const cssUrls = [];
    await Promise.allSettled(
      assetUrls.map(async (url) => {
        const normalized = url.startsWith('/') ? `.${url}` : url;
        if (normalized.endsWith('.css')) cssUrls.push(normalized);
        try {
          const res = await fetch(normalized);
          if (res.ok) await cache.put(normalized, res);
        } catch {
          // ignore
        }
      })
    );

    // 3. Cache self-hosted woff2 fonts referenced from the built CSS
    const fontUrls = new Set();
    for (const cssUrl of cssUrls) {
      const cachedCss = await cache.match(cssUrl);
      if (!cachedCss) continue;
      const cssText = await cachedCss.text();
      for (const f of extractUrls(
        cssText,
        /url\(["']?((?:\.\/|\/)?assets\/[^"')?#]+\.(?:woff2?))(?:\?[^"')]*)?["']?\)/gi
      )) {
        fontUrls.add(f.startsWith('/') ? `.${f}` : f);
      }
    }

    await Promise.allSettled(
      Array.from(fontUrls).map(async (url) => {
        try {
          const res = await fetch(url);
          if (res.ok) await cache.put(url, res);
        } catch {
          // ignore
        }
      })
    );
  } catch {
    // ignore
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => precacheAppAndFonts(cache))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key !== CACHE_NAME).map((oldKey) => caches.delete(oldKey))
        )
      )
      .then(() => self.clients.claim())
      .then(async () => {
        const clientList = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
        for (const client of clientList) {
          client.postMessage({ type: 'BLOOD_OFFLINE_READY', cacheName: CACHE_NAME });
        }
      })
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'GET_OFFLINE_STATUS') {
    if (event.source && 'postMessage' in event.source) {
      event.source.postMessage({ type: 'BLOOD_OFFLINE_READY', cacheName: CACHE_NAME });
    }
  }
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navigation requests: network-first, falling back to cached index.html offline
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
          }
          return response;
        })
        .catch(async () => {
          const cached =
            (await caches.match('./index.html')) || (await caches.match('./'));
          return cached || new Response('Offline', { status: 503, statusText: 'Offline' });
        })
    );
    return;
  }

  // Same-origin static assets (/assets/*, fonts, images, manifest): cache-first
  const isStaticAsset =
    url.pathname.includes('/assets/') ||
    /\.(?:js|css|woff2?|png|svg|ico|webmanifest|json)$/i.test(url.pathname);

  if (isStaticAsset) {
    event.respondWith(
      caches.match(request, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        });
      })
    );
  }
});
