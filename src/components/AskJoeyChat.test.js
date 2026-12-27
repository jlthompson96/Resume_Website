import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

test('opens the Ask about Joey panel and answers a starter prompt', async () => {
    const user = userEvent.setup();
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Open Ask about Joey/i }));
    const panel = await screen.findByRole('dialog', { name: /Ask about Joey/i });
    expect(panel).toBeInTheDocument();

    await user.click(within(panel).getByRole('button', { name: /What does Joey do now/i }));
    expect(await within(panel).findByText(/Joey Thompson is currently Senior Software Engineer - SAVP/i)).toBeInTheDocument();
    expect(within(panel).getByRole('button', { name: /Preview Resume/i })).toBeInTheDocument();
    expect(consoleError).not.toHaveBeenCalled();
    consoleError.mockRestore();
});

test('answers an ATLAS question and can open the project deep dive', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Open Ask about Joey/i }));
    const panel = await screen.findByRole('dialog', { name: /Ask about Joey/i });
    await user.click(within(panel).getByRole('button', { name: /Tell me about ATLAS/i }));
    expect(await within(panel).findByText(/Raspberry Pi 5 stays on/i)).toBeInTheDocument();

    await user.click(within(panel).getByRole('button', { name: /Open ATLAS details/i }));
    expect(await screen.findByRole('dialog', { name: /ATLAS/i })).toBeInTheDocument();
});

test('refuses out-of-scope questions without inventing facts', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Open Ask about Joey/i }));
    const panel = await screen.findByRole('dialog', { name: /Ask about Joey/i });
    await user.type(within(panel).getByLabelText(/Ask Joey a question/i), 'What is the weather in Paris tomorrow?');
    await user.click(within(panel).getByRole('button', { name: /Send question/i }));

    expect(await within(panel).findByText(/only answer from Joey Thompson's portfolio/i)).toBeInTheDocument();
    expect(within(panel).queryByText(/Paris tomorrow is/i)).not.toBeInTheDocument();
});

test('closes the chat panel from the launcher', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Open Ask about Joey/i }));
    expect(await screen.findByRole('dialog', { name: /Ask about Joey/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Close Ask about Joey/i }));
    await waitFor(() => {
        expect(screen.queryByRole('dialog', { name: /Ask about Joey/i })).not.toBeInTheDocument();
    });
});
