import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

function openTerminalButton() {
    return screen.getAllByRole('button', { name: /Open terminal/i })[0];
}

test('opens the terminal from the header button and runs help', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(openTerminalButton());
    const dialog = await screen.findByRole('dialog', { name: /Terminal/i });
    expect(dialog).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Run help/i }));
    expect(await screen.findByText(/Available commands/i)).toBeInTheDocument();
});

test('opens the terminal with Ctrl+K and closes with Escape', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.keyboard('{Control>}k{/Control}');
    expect(await screen.findByRole('dialog', { name: /Terminal/i })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() => {
        expect(screen.queryByRole('dialog', { name: /Terminal/i })).not.toBeInTheDocument();
    });
});

test('does not open the terminal from backtick while typing in the contact form', async () => {
    const user = userEvent.setup();
    render(<App />);

    const nameField = screen.getByRole('textbox', { name: /Name/i });
    await user.click(nameField);
    await user.keyboard('`');

    expect(screen.queryByRole('dialog', { name: /Terminal/i })).not.toBeInTheDocument();
    expect(nameField).toHaveValue('`');
});

test('runs open, filter, resume, and mode commands against app state', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(openTerminalButton());
    const input = await screen.findByLabelText(/Terminal command/i);

    await user.type(input, 'open atlas{Enter}');
    expect(await screen.findByRole('dialog', { name: /ATLAS/i })).toBeInTheDocument();
    await user.keyboard('{Escape}');
    await waitFor(() => {
        expect(screen.queryByRole('dialog', { name: /ATLAS/i })).not.toBeInTheDocument();
        expect(screen.queryByRole('dialog', { name: /Terminal/i })).not.toBeInTheDocument();
    });

    await user.keyboard('{Control>}k{/Control}');
    await user.type(await screen.findByLabelText(/Terminal command/i), 'filter React{Enter}');
    expect(screen.getAllByText(/1 matching role, 3 matching projects/i).length).toBeGreaterThan(0);

    await user.type(screen.getByLabelText(/Terminal command/i), 'resume{Enter}');
    expect(await screen.findByRole('dialog', { name: /Resume preview/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Close resume preview/i }));

    await user.keyboard('{Control>}k{/Control}');
    await user.type(await screen.findByLabelText(/Terminal command/i), 'recruiter{Enter}');
    expect(document.documentElement.dataset.theme).toBe('recruiter');
});

test('supports command history with arrow keys', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(openTerminalButton());
    const input = await screen.findByLabelText(/Terminal command/i);
    await user.type(input, 'about{Enter}');
    await user.keyboard('{ArrowUp}');
    expect(input).toHaveValue('about');
});
