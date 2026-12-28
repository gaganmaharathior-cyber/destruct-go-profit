import React, { useEffect, useRef } from 'react';
import legacyMarkup from './legacy-template.html?raw';

/**
 * React host for the original DESTRUCT-GO-PROFIT experience.
 * The original DOM and imperative animation systems are mounted once inside
 * this React-owned component so their selectors, event sequencing, canvas
 * rendering, Three.js viewer, and original CSS remain intact.
 */
export default function App() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    host.innerHTML = legacyMarkup;
    const loaded = [];
    let cancelled = false;

    const loadClassicScript = (src) => new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.async = false;
      script.onload = () => { loaded.push(script); resolve(); };
      script.onerror = () => reject(new Error(`Unable to load ${src}`));
      document.body.appendChild(script);
    });

    // Keep the exact original execution order: storefront, Three.js, viewer, route UI.
    (async () => {
      try {
        await loadClassicScript('/legacy/boot.js');
        if (cancelled) return;
        await loadClassicScript('/assets/three.min.js');
        if (cancelled) return;
        await loadClassicScript('/assets/viewer3d.js');
        if (cancelled) return;
        await loadClassicScript('/legacy/route.js');
      } catch (error) {
        console.error('[DESTRUCT-GO-PROFIT] Startup failed:', error);
        const notice = document.createElement('p');
        notice.className = 'runtime-error';
        notice.textContent = 'Some project files could not be loaded. Check the browser console and asset paths.';
        host.prepend(notice);
      }
    })();

    return () => {
      cancelled = true;
      // Remove dynamically-added scripts when the React host unmounts.
      loaded.forEach((script) => script.remove());
      // Stop media playback and release animation work owned by the original page.
      host.querySelectorAll('video').forEach((video) => {
        video.pause();
        video.removeAttribute('src');
        video.load();
      });
      const viewer = document.getElementById('look');
      if (viewer?.open) viewer.close();
      document.documentElement.classList.remove('lock');
    };
  }, []);

  return <div ref={hostRef} id="legacy-experience" />;
}
