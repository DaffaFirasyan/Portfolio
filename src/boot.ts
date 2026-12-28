/** The loading screen stays at least this long from the start of the page load. */
const MINIMUM_MS = 380;
/** The fade in index.html's stylesheet (`#boot` opacity transition). */
const FADE_MS = 220;
/** Slow fonts must not hold the page back for ever. */
const FONT_WAIT_MS = 400;

/**
 * Takes down the loading screen that index.html puts up before any script has
 * run (and makes the page behind it usable again). It goes when the app has
 * rendered, the fonts are in and 1.5 s of the page's life have passed, whichever
 * is last; a slow load gets no extra wait. A click, a key press or the Skip
 * button ends it at once. `elapsed` is the page's age in ms; a test passes its own.
 */
export function dismissBoot(elapsed: number = performance.now()): void {
  const boot = document.getElementById('boot');
  if (!boot) return;

  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    document.removeEventListener('keydown', finish);
    document.getElementById('root')?.removeAttribute('inert');
    boot.classList.add('boot-out');
    window.setTimeout(() => boot.remove(), FADE_MS);
  };

  const fonts =
    'fonts' in document
      ? Promise.race([
          document.fonts.ready,
          new Promise<void>((resolve) => window.setTimeout(resolve, FONT_WAIT_MS)),
        ])
      : Promise.resolve();
  const minimum = new Promise<void>((resolve) =>
    window.setTimeout(resolve, Math.max(0, MINIMUM_MS - elapsed)),
  );
  void Promise.all([fonts, minimum]).then(finish);

  boot.addEventListener('click', finish);
  document.addEventListener('keydown', finish);
}
