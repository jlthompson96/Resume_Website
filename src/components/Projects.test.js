import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { resetGithubStatsCache } from '../utils/githubStats';

function mockGithubStats(repos) {
    resetGithubStatsCache();
    globalThis.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ repos }),
    });
}

test('opens a project deep dive from View Details and closes with Escape', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getAllByRole('button', { name: /View Details/i })[0]);

    const dialog = await screen.findByRole('dialog', { name: /ATLAS/i });
    expect(within(dialog).getByText(/Raspberry Pi 5 stays on and holds every secret/i)).toBeInTheDocument();
    expect(within(dialog).getByRole('img', { name: /ATLAS architecture/i })).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: /GitHub/i })).toHaveAttribute(
        'href',
        'https://github.com/jlthompson96/ATLAS'
    );

    await user.keyboard('{Escape}');
    await waitFor(() => {
        expect(screen.queryByRole('dialog', { name: /ATLAS/i })).not.toBeInTheDocument();
    });
});

test('opens a project deep dive by clicking the card and can move to the next project', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByText(/privacy-first voice assistant/i));

    const dialog = await screen.findByRole('dialog', { name: /ATLAS/i });
    await user.click(within(dialog).getByRole('button', { name: /Next project/i }));

    const holocronDialog = await screen.findByRole('dialog', { name: /HolocronAI/i });
    expect(within(holocronDialog).getByText(/OpenAI-compatible server such as LM Studio or Ollama/i)).toBeInTheDocument();
});

test('shows live GitHub metadata on cards and in the deep dive when the API succeeds', async () => {
    mockGithubStats({
        ATLAS: {
            language: 'Python',
            stars: 3,
            pushedAt: '2026-12-20T00:00:00Z',
            htmlUrl: 'https://github.com/jlthompson96/ATLAS',
        },
    });

    const user = userEvent.setup();
    render(<App />);

    expect(await screen.findByText('Python')).toBeInTheDocument();
    expect(screen.getByText(/3 stars/i)).toBeInTheDocument();

    await user.click(screen.getAllByRole('button', { name: /View Details/i })[0]);
    const dialog = await screen.findByRole('dialog', { name: /ATLAS/i });
    expect(within(dialog).getByText('Python')).toBeInTheDocument();
    expect(within(dialog).getByText(/3 stars/i)).toBeInTheDocument();
});

test('renders no GitHub metadata and no console errors when the stats API fails', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    resetGithubStatsCache();
    globalThis.fetch = vi.fn().mockRejectedValue(new Error('offline'));

    render(<App />);

    await waitFor(() => {
        expect(globalThis.fetch).toHaveBeenCalled();
    });

    expect(screen.queryByText(/Updated /i)).not.toBeInTheDocument();
    expect(screen.queryByText(/\d+ stars?/i)).not.toBeInTheDocument();
    expect(document.querySelector('.github-meta')).not.toBeInTheDocument();
    expect(consoleError).not.toHaveBeenCalled();
    consoleError.mockRestore();
});

test('keeps skill filtering working with project detail buttons on the cards', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Filter by React.js/i }));

    expect(screen.getByText('HolocronAI')).toBeVisible();
    expect(screen.getByText('ATLAS')).not.toBeVisible();
    expect(screen.getAllByRole('button', { name: /View Details/i }).length).toBeGreaterThan(0);
});
