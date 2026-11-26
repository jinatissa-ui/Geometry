/* Offline cache for the complete geometry book. */
const CACHE_NAME = "geometry-book-v1";
const PRECACHE_URLS = ["./css/book.css","./icons/apple-touch-icon.png","./icons/favicon-32.png","./icons/icon-192.png","./icons/icon-512.png","./images/@.png","./images/anvalop.png","./images/back.png","./images/call.jpg","./images/ege.png","./images/first.png","./images/flip.wav","./images/flip2.wav","./images/front.jpg","./images/happy.png","./images/head.jpg","./images/head2.jpg","./images/last.png","./images/next.png","./images/pag.png","./images/pagein.jpg","./images/pagein1.jpg","./images/pcgirl.png","./images/pcgirl2.png","./images/pho.png","./images/poli/ba1.png","./images/poli/ba2.png","./images/poli/ba3.png","./images/poli/ba4.png","./images/poli/ex1.png","./images/poli/ex2.png","./images/poli/p4.png","./images/poli/p5.png","./images/poli/p6.png","./images/poli/p7.png","./images/poli/p8.png","./images/poli/poli4.png","./images/poli/poli5.png","./images/poli/poli6.png","./images/poli/poli7.png","./images/poli/poli8.png","./images/prisem.gif","./images/reset.png","./images/sound1.gif","./images/sound2.gif","./images/star.gif","./images/zoom.png","./index.html","./js/book.js","./js/pwa.js","./katex/contrib/auto-render.js","./katex/contrib/auto-render.min.js","./katex/contrib/auto-render.mjs","./katex/contrib/copy-tex.js","./katex/contrib/copy-tex.min.js","./katex/contrib/copy-tex.mjs","./katex/contrib/mathtex-script-type.js","./katex/contrib/mathtex-script-type.min.js","./katex/contrib/mathtex-script-type.mjs","./katex/contrib/mhchem.js","./katex/contrib/mhchem.min.js","./katex/contrib/mhchem.mjs","./katex/contrib/render-a11y-string.js","./katex/contrib/render-a11y-string.min.js","./katex/contrib/render-a11y-string.mjs","./katex/fonts/KaTeX_AMS-Regular.ttf","./katex/fonts/KaTeX_AMS-Regular.woff","./katex/fonts/KaTeX_AMS-Regular.woff2","./katex/fonts/KaTeX_Caligraphic-Bold.ttf","./katex/fonts/KaTeX_Caligraphic-Bold.woff","./katex/fonts/KaTeX_Caligraphic-Bold.woff2","./katex/fonts/KaTeX_Caligraphic-Regular.ttf","./katex/fonts/KaTeX_Caligraphic-Regular.woff","./katex/fonts/KaTeX_Caligraphic-Regular.woff2","./katex/fonts/KaTeX_Fraktur-Bold.ttf","./katex/fonts/KaTeX_Fraktur-Bold.woff","./katex/fonts/KaTeX_Fraktur-Bold.woff2","./katex/fonts/KaTeX_Fraktur-Regular.ttf","./katex/fonts/KaTeX_Fraktur-Regular.woff","./katex/fonts/KaTeX_Fraktur-Regular.woff2","./katex/fonts/KaTeX_Main-Bold.ttf","./katex/fonts/KaTeX_Main-Bold.woff","./katex/fonts/KaTeX_Main-Bold.woff2","./katex/fonts/KaTeX_Main-BoldItalic.ttf","./katex/fonts/KaTeX_Main-BoldItalic.woff","./katex/fonts/KaTeX_Main-BoldItalic.woff2","./katex/fonts/KaTeX_Main-Italic.ttf","./katex/fonts/KaTeX_Main-Italic.woff","./katex/fonts/KaTeX_Main-Italic.woff2","./katex/fonts/KaTeX_Main-Regular.ttf","./katex/fonts/KaTeX_Main-Regular.woff","./katex/fonts/KaTeX_Main-Regular.woff2","./katex/fonts/KaTeX_Math-BoldItalic.ttf","./katex/fonts/KaTeX_Math-BoldItalic.woff","./katex/fonts/KaTeX_Math-BoldItalic.woff2","./katex/fonts/KaTeX_Math-Italic.ttf","./katex/fonts/KaTeX_Math-Italic.woff","./katex/fonts/KaTeX_Math-Italic.woff2","./katex/fonts/KaTeX_SansSerif-Bold.ttf","./katex/fonts/KaTeX_SansSerif-Bold.woff","./katex/fonts/KaTeX_SansSerif-Bold.woff2","./katex/fonts/KaTeX_SansSerif-Italic.ttf","./katex/fonts/KaTeX_SansSerif-Italic.woff","./katex/fonts/KaTeX_SansSerif-Italic.woff2","./katex/fonts/KaTeX_SansSerif-Regular.ttf","./katex/fonts/KaTeX_SansSerif-Regular.woff","./katex/fonts/KaTeX_SansSerif-Regular.woff2","./katex/fonts/KaTeX_Script-Regular.ttf","./katex/fonts/KaTeX_Script-Regular.woff","./katex/fonts/KaTeX_Script-Regular.woff2","./katex/fonts/KaTeX_Size1-Regular.ttf","./katex/fonts/KaTeX_Size1-Regular.woff","./katex/fonts/KaTeX_Size1-Regular.woff2","./katex/fonts/KaTeX_Size2-Regular.ttf","./katex/fonts/KaTeX_Size2-Regular.woff","./katex/fonts/KaTeX_Size2-Regular.woff2","./katex/fonts/KaTeX_Size3-Regular.ttf","./katex/fonts/KaTeX_Size3-Regular.woff","./katex/fonts/KaTeX_Size3-Regular.woff2","./katex/fonts/KaTeX_Size4-Regular.ttf","./katex/fonts/KaTeX_Size4-Regular.woff","./katex/fonts/KaTeX_Size4-Regular.woff2","./katex/fonts/KaTeX_Typewriter-Regular.ttf","./katex/fonts/KaTeX_Typewriter-Regular.woff","./katex/fonts/KaTeX_Typewriter-Regular.woff2","./katex/katex.css","./katex/katex.js","./katex/katex.min.css","./katex/katex.min.js","./katex/katex.mjs","./manifest.webmanifest","./pages/page1.html","./pages/page10.html","./pages/page11.html","./pages/page12.html","./pages/page13.html","./pages/page14.html","./pages/page15.html","./pages/page16.html","./pages/page17.html","./pages/page18.html","./pages/page19.html","./pages/page2.html","./pages/page20.html","./pages/page21.html","./pages/page22.html","./pages/page23.html","./pages/page24.html","./pages/page25.html","./pages/page26.html","./pages/page27.html","./pages/page28.html","./pages/page29.html","./pages/page3.html","./pages/page30.html","./pages/page31.html","./pages/page32.html","./pages/page33.html","./pages/page34.html","./pages/page35.html","./pages/page36.html","./pages/page4.html","./pages/page5.html","./pages/page501.html","./pages/page6.html","./pages/page7.html","./pages/page8.html","./pages/page9.html"];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll(PRECACHE_URLS); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (key) {
          if (key !== CACHE_NAME) return caches.delete(key);
          return undefined;
        }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(function (response) {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(function (cache) { cache.put(request, copy); });
          }
          return response;
        })
        .catch(function () {
          return caches.match(request).then(function (cached) {
            return cached || caches.match("./index.html");
          });
        })
    );
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then(async function (cache) {
      const cached = await cache.match(request);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put(request, response.clone());
        return response;
      } catch (error) {
        return cached;
      }
    })
  );
});
