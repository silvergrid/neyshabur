// Home-screen version: registers the offline copy once the game is up, and offers "Add to Home Screen" on the start screen.
(() => {
  const installed = matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches || navigator.standalone === true;
  const later = f => { const t = setInterval(() => { if (window.READY) { clearInterval(t); f(); } }, 500); };
  if ('serviceWorker' in navigator) later(() => { navigator.serviceWorker.register('sw.js').catch(() => {}); if (installed) navigator.storage?.persist?.().catch(() => {}); });
  if (installed) return;
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1; let ask = null;
  const css = document.createElement('style'); css.textContent = `.homescreen{position:absolute;z-index:31;top:calc(var(--st) + 12px);right:calc(var(--sr) + 12px);display:flex;flex-direction:column;align-items:flex-end;gap:8px;max-width:330px;pointer-events:auto}
.homescreen button{min-height:44px;padding:0 16px;border-radius:10px;background:var(--plaster);color:var(--ink);font-weight:700}.homescreen p{padding:10px 14px;border-radius:10px;background:var(--plaster);color:var(--ink);font-size:14px}`; document.head.append(css);
  const box = document.createElement('div'); box.className = 'homescreen'; box.innerHTML = '<button type="button">Add to Home Screen</button><p hidden aria-live="polite"></p>'; const [b, p] = box.children;
  const show = () => { if (box.isConnected) return; document.getElementById('ui').append(box); const t = setInterval(() => { const s = document.querySelector('.start'); if (!s || s.classList.contains('gone')) { clearInterval(t); box.remove(); } }, 300); };
  b.addEventListener('click', async () => {
    if (ask) { const a = ask; ask = null; a.prompt(); if ((await a.userChoice).outcome === 'accepted') box.remove(); return; }
    p.hidden = !p.hidden; p.textContent = ios ? 'Tap the Share button in Safari, then “Add to Home Screen”.' : 'Open the browser menu, then choose “Add to Home screen” or “Install app”.';
  });
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; show(); }); addEventListener('appinstalled', () => box.remove()); if (ios) show();
})();
