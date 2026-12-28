import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '@/App';
import { VIEW_KEY } from './ExpeditionProvider';

describe('Guided Observatory Expedition', () => {
  beforeEach(() => {
    localStorage.setItem(VIEW_KEY, 'expedition');
    window.history.replaceState(null, '', '/');
  });

  afterEach(() => {
    localStorage.clear();
    window.history.replaceState(null, '', '/');
    vi.restoreAllMocks();
  });

  it('walks through all 6 stations with Next / Prev and opens modals without truncation', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Observatory Gate
    expect(screen.getByRole('button', { name: /begin expedition/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /begin expedition/i }));

    // Station 01 — Profile & Research + Full Bio dialog
    expect(screen.getByText('01 / 06')).toBeInTheDocument();
    expect(screen.getByText(/ICADEIS 2026/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /read full biography/i }));
    expect(screen.getByRole('dialog', { name: /read full biography/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^close$/i }));

    // Station 02 — Skills
    await user.click(screen.getByRole('button', { name: /next:/i }));
    expect(screen.getByText('02 / 06')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Neo4j' }));
    expect(screen.getByRole('button', { name: /open project/i })).toBeInTheDocument();

    // Station 03 — Experience + Record modal
    await user.click(screen.getByRole('button', { name: /next:/i }));
    expect(screen.getByText('03 / 06')).toBeInTheDocument();
    await user.click(screen.getAllByRole('button', { name: /open record/i })[0]);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^close$/i }));

    // Station 04 — Projects + Detail modal
    await user.click(screen.getByRole('button', { name: /next:/i }));
    expect(screen.getByText('04 / 06')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /view details/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^close$/i }));

    // Station 05 — Education & Paginated 14 Certificates (1–4 of 14 -> 5–8 of 14)
    await user.click(screen.getByRole('button', { name: /next:/i }));
    expect(screen.getByText('05 / 06')).toBeInTheDocument();
    expect(screen.getByText(/1–4 of 14/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /next certificate/i }));
    expect(screen.getByText(/5–8 of 14/)).toBeInTheDocument();

    // Station 06 — Contact + Star Atlas jump map
    await user.click(screen.getByRole('button', { name: /next:/i }));
    expect(screen.getByText('06 / 06')).toBeInTheDocument();

    await user.click(screen.getAllByRole('button', { name: /star map/i })[0]);
    expect(await screen.findByRole('dialog', { name: /star map/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^close$/i }));

    // Switch cleanly to Reading mode
    await user.click(screen.getAllByRole('button', { name: /reading mode/i })[0]);
    expect(document.querySelector('footer')).not.toBeNull();
  });
});
