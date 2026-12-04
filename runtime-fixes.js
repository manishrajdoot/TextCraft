// Correct the fit calculation from the previous release. Zoom is the rendered scale,
// so the artboard dimensions must be multiplied by it exactly once.
const canvas = document.querySelector('#artboard');
const shell = document.querySelector('#canvas-shell');
const viewport = document.querySelector('#stage-viewport');
const zoomLabel = document.querySelector('#zoom-reset');

if (canvas && shell && viewport && zoomLabel) {
  const applyDisplayedZoom = () => {
    const percentage = Number.parseFloat(zoomLabel.textContent) || 100;
    const scale = Math.max(0.1, Math.min(8, percentage / 100));
    shell.style.width = `${Math.round(canvas.width * scale)}px`;
    shell.style.maxWidth = 'none';
  };

  const zoomObserver = new MutationObserver(applyDisplayedZoom);
  zoomObserver.observe(zoomLabel, { childList: true, characterData: true, subtree: true });
  requestAnimationFrame(() => requestAnimationFrame(applyDisplayedZoom));
  window.addEventListener('resize', () => requestAnimationFrame(applyDisplayedZoom), { passive: true });
}

// Register the app worker with an explicit update check so GitHub Pages clients
// don't remain on an older cached shell after a deployment.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
      .then((registration) => registration.update())
      .catch(() => {});
  }, { once: true });
}
