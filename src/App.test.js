import { render, screen, waitFor } from '@testing-library/react';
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

test('expands the most recent role by default and toggles highlights', async () => {
  const user = userEvent.setup();
  render(<App />);

  expect(screen.getByText(/Drove advanced Generative AI adoption/i)).toBeVisible();
  expect(screen.getByText(/expertly configuring Helm charts/i)).not.toBeVisible();

  await user.click(screen.getAllByRole('button', { name: /Show highlights/i })[0]);
  expect(screen.getByText(/expertly configuring Helm charts/i)).toBeVisible();

  await user.click(screen.getByRole('button', { name: /Expand all/i }));
  expect(screen.getByText(/migrating to WordPress/i)).toBeVisible();

  await user.click(screen.getByRole('button', { name: /Collapse all/i }));
  await waitFor(() => {
    expect(screen.getByText(/Drove advanced Generative AI adoption/i)).not.toBeVisible();
  });
});

test('filters experience and projects from skill chips and clears the filter', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole('button', { name: /Filter by React.js/i }));

  expect(screen.getAllByText(/1 matching role, 3 matching projects/i).length).toBeGreaterThan(0);
  expect(screen.getByText('HolocronAI')).toBeVisible();
  expect(screen.getByText('Space Exploration')).toBeVisible();
  expect(screen.getByText('BullRun')).toBeVisible();
  expect(screen.getByText('ATLAS')).not.toBeVisible();
  expect(screen.getByText('9erPark')).not.toBeVisible();
  expect(screen.getByText('Software Engineer - AVP')).toBeVisible();
  expect(screen.getByText('IT Systems Administrator')).not.toBeVisible();

  await user.click(screen.getAllByRole('button', { name: /Clear filter/i })[0]);

  expect(screen.getByText('ATLAS')).toBeVisible();
  expect(screen.getByText('9erPark')).toBeVisible();
  expect(screen.getByText('IT Systems Administrator')).toBeVisible();
});

test('opens the resume preview modal with fallback actions', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole('button', { name: /Preview Resume/i }));

  expect(screen.getByRole('dialog', { name: /Resume preview/i })).toBeInTheDocument();
  expect(screen.getByTitle('Joseph Thompson resume PDF preview')).toHaveAttribute(
    'src',
    '/Joseph_Thompson_Resume.pdf'
  );
  expect(screen.getByRole('link', { name: /Open PDF in new tab/i })).toHaveAttribute(
    'href',
    '/Joseph_Thompson_Resume.pdf'
  );
  expect(screen.getByRole('button', { name: /Download PDF/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Download DOCX/i })).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: /Close resume preview/i }));
  await waitFor(() => {
    expect(screen.queryByRole('dialog', { name: /Resume preview/i })).not.toBeInTheDocument();
  });
});

test('copies existing contact links and shows Copied feedback', async () => {
  const user = userEvent.setup();
  const writeText = vi.fn().mockResolvedValue();
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText },
  });

  render(<App />);

  await user.click(screen.getAllByRole('button', { name: /Copy LinkedIn/i })[0]);
  expect(writeText).toHaveBeenCalledWith('https://www.linkedin.com/in/joseph-l-thompson/');
  expect(screen.getAllByRole('button', { name: /LinkedIn copied/i })[0]).toHaveTextContent('Copied!');

  await user.click(screen.getAllByRole('button', { name: /Copy GitHub/i })[0]);
  expect(writeText).toHaveBeenCalledWith('https://github.com/jlthompson96');

  await user.click(screen.getAllByRole('button', { name: /Copy Email/i })[0]);
  expect(writeText).toHaveBeenCalledWith('joeythompson1014@gmail.com');
});
