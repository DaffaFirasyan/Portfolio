import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LanguageProvider } from '@/context/LanguageContext';
import { SkillHighlightProvider } from '@/highlight/SkillHighlight';
import { PassportProvider, usePassport } from '@/passport/PassportProvider';
import { ALL_STAMPS, STORAGE_KEY } from '@/passport/stamps';
import SkyCanvas from './SkyCanvas';

function fakeContext() {
  const fills: number[] = [];
  const ctx = new Proxy(
    {},
    {
      get: (_target, prop: string) => {
        if (prop === 'createLinearGradient') return () => ({ addColorStop() {} });
        if (prop === 'getImageData') return () => ({ data: new Uint8ClampedArray(480 * 220 * 4) });
        if (prop === 'fill') return () => fills.push(1);
        return () => {};
      },
      set: () => true,
    },
  );
  return { ctx, fills };
}

function mockMotion(reduce: boolean) {
  vi.spyOn(window, 'matchMedia').mockImplementation(
    (query: string) =>
      ({
        matches: query.includes('reduce') ? reduce : false,
        media: query,
        addEventListener() {},
        removeEventListener() {},
      }) as unknown as MediaQueryList,
  );
}

describe('SkyCanvas', () => {
  afterEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('renders one decorative canvas behind the page and a hidden comet catch button', () => {
    const { container } = render(
      <LanguageProvider>
        <PassportProvider>
          <SkillHighlightProvider>
            <SkyCanvas />
          </SkillHighlightProvider>
        </PassportProvider>
      </LanguageProvider>,
    );
    const canvas = container.querySelector('canvas');
    expect(canvas).toHaveAttribute('aria-hidden', 'true');
    expect(canvas).toHaveClass('pointer-events-none', '-z-10');
    expect(container.querySelector('button[hidden]')).not.toBeNull();
  });

  it('paints one still frame and starts no loop when reduced motion is enabled', () => {
    const { ctx, fills } = fakeContext();
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx as never);
    const raf = vi.spyOn(window, 'requestAnimationFrame');
    mockMotion(true);

    render(
      <LanguageProvider>
        <PassportProvider>
          <SkillHighlightProvider>
            <SkyCanvas />
          </SkillHighlightProvider>
        </PassportProvider>
      </LanguageProvider>,
    );
    expect(fills.length).toBeGreaterThan(0);
    expect(raf).not.toHaveBeenCalled();
  });

  it('stamps "comet" when the comet catch button is clicked', async () => {
    const { ctx } = fakeContext();
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx as never);
    mockMotion(true);

    function Peek() {
      const { stamps } = usePassport();
      return <p data-testid="stamps">{stamps.join(',')}</p>;
    }

    const { container } = render(
      <LanguageProvider>
        <PassportProvider>
          <SkillHighlightProvider>
            <SkyCanvas />
            <Peek />
          </SkillHighlightProvider>
        </PassportProvider>
      </LanguageProvider>,
    );

    const cometBtn = container.querySelector<HTMLButtonElement>('button')!;
    cometBtn.hidden = false;
    await userEvent.click(cometBtn);
    expect(screen.getByTestId('stamps').textContent).toContain('comet');
  });

  it('renders cleanly when the passport is full (10/10 initials finale)', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...ALL_STAMPS]));
    const { ctx } = fakeContext();
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx as never);
    mockMotion(true);

    render(
      <LanguageProvider>
        <PassportProvider>
          <SkillHighlightProvider>
            <SkyCanvas />
          </SkillHighlightProvider>
        </PassportProvider>
      </LanguageProvider>,
    );
    expect(document.querySelector('canvas')).not.toBeNull();
  });
});
