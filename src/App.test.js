import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('renders the resume site and project grid', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /Joey Thompson/i, level: 2 })).toBeInTheDocument();
  expect(screen.getByText('Project Grid')).toBeInTheDocument();
  expect(screen.getByText('ATLAS')).toBeInTheDocument();
  expect(screen.getByText('HolocronAI')).toBeInTheDocument();
  expect(screen.getByText('Space Exploration')).toBeInTheDocument();
  expect(screen.getByText('9erPark')).toBeInTheDocument();
  expect(screen.getByText('BullRun')).toBeInTheDocument();
});

test('toggles Recruiter Mode and persists the choice', async () => {
  const user = userEvent.setup();
  render(<App />);

  const recruiterToggle = screen.getAllByRole('button', { name: /Enable Recruiter Mode/i })[0];
  await user.click(recruiterToggle);

  expect(document.documentElement.dataset.theme).toBe('recruiter');
  expect(localStorage.getItem('resume-theme')).toBe('recruiter');
  expect(screen.getAllByRole('button', { name: /Disable Recruiter Mode/i })[0]).toBeInTheDocument();
});

test('keeps UI sounds muted by default and persists enabling them', async () => {
  const user = userEvent.setup();
  render(<App />);

  expect(localStorage.getItem('resume-ui-sounds')).toBe('false');
  const soundToggle = screen.getAllByRole('button', { name: /Enable UI sounds/i })[0];
  expect(soundToggle).toHaveAttribute('aria-pressed', 'false');

  await user.click(soundToggle);

  expect(localStorage.getItem('resume-ui-sounds')).toBe('true');
  expect(screen.getAllByRole('button', { name: /Mute UI sounds/i })[0]).toHaveAttribute('aria-pressed', 'true');
});

test('restores Recruiter Mode from localStorage', () => {
  localStorage.setItem('resume-theme', 'recruiter');
  render(<App />);

  expect(document.documentElement.dataset.theme).toBe('recruiter');
  expect(screen.getAllByRole('button', { name: /Disable Recruiter Mode/i })[0]).toBeInTheDocument();
});
