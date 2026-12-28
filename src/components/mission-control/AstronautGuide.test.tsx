import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import AstronautWidget, { AstronautWarpPilot } from './AstronautGuide';
import { LanguageProvider } from '@/context/LanguageContext';
import { ExpeditionProvider, VIEW_KEY } from '@/expedition/ExpeditionProvider';
import { PassportProvider } from '@/passport/PassportProvider';

function renderWidget() {
  return render(
    <LanguageProvider>
      <PassportProvider>
        <ExpeditionProvider>
          <AstronautWidget />
        </ExpeditionProvider>
      </PassportProvider>
    </LanguageProvider>,
  );
}

describe('Unified AstronautWidget (Story + Mission AI)', () => {
  beforeEach(() => {
    localStorage.setItem(VIEW_KEY, 'expedition');
    window.history.replaceState(null, '', '/');
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('starts closed, opens 2-tab Story & Mission AI console, answers real queries, and closes cleanly', async () => {
    const user = userEvent.setup();
    renderWidget();

    expect(screen.queryByRole('tablist')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /open astronaut & mission ai/i }));
    expect(screen.getByText(/6-Chapter Flight Log/i)).toBeInTheDocument();

    // Switch to Mission AI tab
    await user.click(screen.getByRole('tab', { name: /mission ai/i }));
    expect(screen.getByText(/VERIFIED DATA/i)).toBeInTheDocument();

    // Ask AI research quick prompt
    await user.click(screen.getByRole('button', { name: /summarize daffa’s ai & ieee research/i }));
    expect(screen.getByText(/MSN-01 · IEEE 2026/i)).toBeInTheDocument();
    expect(screen.getByText(/92\.9%/)).toBeInTheDocument();

    // Close cleanly
    await user.click(screen.getByRole('button', { name: /close astronaut console/i }));
    expect(screen.getByRole('button', { name: /open astronaut & mission ai/i })).toBeInTheDocument();
  });

  it('opens directly into Mission AI in Reading mode without the Expedition Story tab', async () => {
    localStorage.setItem(VIEW_KEY, 'read');
    const user = userEvent.setup();
    renderWidget();

    await user.click(screen.getByRole('button', { name: /open astronaut & mission ai/i }));
    expect(screen.queryByRole('tablist')).not.toBeInTheDocument();
    expect(screen.getByText(/VERIFIED DATA/i)).toBeInTheDocument();
  });

  it('renders AstronautWarpPilot with the flying 3D astronaut asset', () => {
    const { container } = render(<AstronautWarpPilot />);
    const img = container.querySelector('img');
    expect(img).toHaveAttribute('src', '/astronaut/astro-fly.webp');
  });
});
