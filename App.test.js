import { render, screen } from '@testing-library/react';
import App from './App';

test('Hello world heading', () => {
  render(<App />);
  const linkElement = screen.getByText(/Hello World/i);
  expect(heading).toBeInTheDocument();
});
