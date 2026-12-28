import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { dismissBoot } from './boot';

const read = (...parts: string[]) => readFileSync(join(process.cwd(), ...parts), 'utf8');
const html = read('index.html');
const css = read('src', 'index.css');

describe('the loading screen in index.html', () => {
  it('uses the same colours as the stylesheet, in both modes', () => {
    // index.html has no stylesheet to read when it paints, so it carries copies.
    const tokens = (block: string, names: string[]) =>
      names.map((name) => block.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`, 'i'))?.[1]);

    const darkAt = css.indexOf('@media (prefers-color-scheme: dark)');
    const cssLight = tokens(css.slice(css.indexOf(':root {'), darkAt), ['c-ground', 'c-ink', 'c-seal', 'c-hair']);
    const cssDark = tokens(css.slice(darkAt, css.indexOf('@theme')), ['c-ground', 'c-ink', 'c-seal', 'c-hair']);

    const bootStyle = html.slice(html.indexOf('#boot {'), html.indexOf('#boot.boot-out'));
    const lightAt = bootStyle.indexOf('@media (prefers-color-scheme: light)');
    const names = ['boot-ground', 'boot-ink', 'boot-accent', 'boot-edge'];
    const bootDark = tokens(bootStyle.slice(0, lightAt), names);
    const bootLight = tokens(bootStyle.slice(lightAt), names);

    expect(bootDark).toEqual(cssDark);
    expect(bootLight).toEqual(cssLight);
  });

  it('is a status region with eleven stars, three lines and a skip button', () => {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const boot = doc.getElementById('boot');
    expect(boot).not.toBeNull();
    expect(boot!.getAttribute('role')).toBe('status');
    expect(boot!.querySelectorAll('.boot-stars circle')).toHaveLength(11);
    expect(boot!.querySelectorAll('.boot-lines polyline')).toHaveLength(3);
    expect(boot!.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
    expect(boot!.querySelector('#boot-skip')?.tagName).toBe('BUTTON');
    expect(doc.getElementById('root')!.nextElementSibling).toBe(boot);
  });

  it('is shown once per session, never for reduced motion, and is never a trap', () => {
    expect(html).toContain("sessionStorage.getItem('daffa_boot')");
    expect(html).toContain("matchMedia('(prefers-reduced-motion: reduce)')");
    expect(html).toContain('<noscript><style>#boot { display: none; }</style></noscript>');
    // The page behind it is inert while it is up, and a timer frees it if the bundle never arrives.
    expect(html).toContain("setAttribute('inert', '')");
    expect(html).toContain('}, 6000);');
  });
});

describe('dismissBoot', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    document.body.innerHTML =
      '<div id="root" inert></div><div id="boot"><button id="boot-skip" type="button">Skip</button></div>';
  });
  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = '';
  });

  const boot = () => document.getElementById('boot');
  const root = () => document.getElementById('root')!;

  it('keeps the screen briefly for the fast constellation spark, then fades it and frees the page', async () => {
    dismissBoot(0);
    await vi.advanceTimersByTimeAsync(300);
    expect(boot()).not.toHaveClass('boot-out');
    expect(root()).toHaveAttribute('inert');

    await vi.advanceTimersByTimeAsync(100);
    expect(boot()).toHaveClass('boot-out');
    expect(root()).not.toHaveAttribute('inert');

    await vi.advanceTimersByTimeAsync(220);
    expect(boot()).toBeNull();
  });

  it('adds no wait to a slow load: the page is already older than the minimum', async () => {
    dismissBoot(4000);
    await vi.advanceTimersByTimeAsync(0);
    expect(boot()).toHaveClass('boot-out');
  });

  it('ends at once when the screen is clicked', async () => {
    dismissBoot(0);
    boot()!.click();
    expect(boot()).toHaveClass('boot-out');
    expect(root()).not.toHaveAttribute('inert');
  });

  it('ends at once on a key press, and a second trigger changes nothing', async () => {
    dismissBoot(0);
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(boot()).toHaveClass('boot-out');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }));
    await vi.advanceTimersByTimeAsync(2000);
    expect(boot()).toBeNull();
  });

  it('does nothing when index.html did not show the screen', () => {
    document.body.innerHTML = '<div id="root"></div>';
    expect(() => dismissBoot(0)).not.toThrow();
  });
});
