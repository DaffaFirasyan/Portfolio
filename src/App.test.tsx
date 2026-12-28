import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { SECTIONS } from '@/data/sections';

describe('App', () => {
  afterEach(() => {
    localStorage.clear();
    window.history.replaceState(null, '', '/');
    vi.restoreAllMocks();
  });

  it('renders every section anchor in the documented order in Reading mode', () => {
    const { container } = render(<App />);
    const ids = Array.from(container.querySelectorAll('section')).map((s) => s.id);
    expect(ids).toEqual(SECTIONS.map((s) => s.id));
  });

  it('has exactly one h1', () => {
    render(<App />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });

  it('builds every section header from the shared metadata', () => {
    const { container } = render(<App />);

    for (const meta of SECTIONS) {
      if (!meta.title) continue;

      const section = container.querySelector<HTMLElement>(`#${meta.id}`);
      expect(section, `no section rendered for "${meta.id}"`).not.toBeNull();

      const eyebrow = `${String(meta.index).padStart(2, '0')} / ${meta.label}`;
      expect(within(section!).queryByText(eyebrow)).not.toBeInTheDocument();
      expect(
        within(section!).getByRole('heading', { level: 2, name: meta.title }),
      ).toBeInTheDocument();
    }
  });

  it('keeps the skip link ahead of the navigation and points it at #about', () => {
    const { container } = render(<App />);
    const focusable = container.querySelectorAll('a[href], button');
    expect(focusable[0]).toHaveTextContent(/skip to content/i);
    expect(screen.getByRole('link', { name: /skip to content/i })).toHaveAttribute('href', '#about');
  });

  it('mounts the decorative sky, footer, and Star map / Passport trigger in Reading mode', () => {
    localStorage.clear();
    const { container } = render(<App />);
    expect(container.querySelector('canvas')).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('footer')).not.toBeNull();
    expect(screen.getAllByRole('button', { name: /star map/i })[0]).toBeInTheDocument();
  });

  it('starts on the Observatory Gate in Expedition mode when canvas is available, and opens Station 01 on click', async () => {
    const user = userEvent.setup();
    const ctx = new Proxy(
      {},
      {
        get: (_target, prop: string) =>
          prop === 'createLinearGradient' || prop === 'createRadialGradient'
            ? () => ({ addColorStop() {} })
            : () => {},
        set: () => true,
      },
    );
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx as never);
    localStorage.clear();
    window.history.replaceState(null, '', '/');

    const { container } = render(<App />);
    expect(screen.getByRole('button', { name: /begin expedition/i })).toBeInTheDocument();
    expect(container.querySelector('footer')).toBeNull();

    await user.click(screen.getByRole('button', { name: /begin expedition/i }));
    expect(screen.getByText('01 / 06')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /next:/i })).toBeInTheDocument();
  });

  it('gives every section a stamp slot in Reading mode', () => {
    const { container } = render(<App />);
    for (const meta of SECTIONS) {
      expect(container.querySelector(`[data-stamp="${meta.id}"]`), meta.id).not.toBeNull();
    }
  });
});
