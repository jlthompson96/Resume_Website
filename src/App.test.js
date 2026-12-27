import { render, screen } from '@testing-library/react';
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
