import { render, screen } from '@testing-library/react';
import BookingForm from './components/BookingForm';

const mockProps = {
  availableTimes: {
    availableTimes: ["17:00", "18:00", "19:00", "20:00"]
  },
  dispatch: jest.fn(),
  submitForm: jest.fn().mockResolvedValue(true)
};

test('BookingForm renders correctly', () => {
  render(<BookingForm {...mockProps} />);

  expect(screen.getByText("Make a Reservation")).toBeInTheDocument();
  expect(screen.getByLabelText(/choose date/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/choose time/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
});