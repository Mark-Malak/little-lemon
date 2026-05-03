import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

// Test suite for the main App component
describe('App Component', () => {
  test('renders without crashing', () => {
    render(<App />);

    // Check that the app renders (basic smoke test)
    expect(screen.getByText("Reserve Table")).toBeInTheDocument();
  });
});