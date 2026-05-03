import React, { useState } from "react";
import Swal from 'sweetalert2';
import '../BookingForm.css';

/**
 * BookingForm component handles the reservation form for Little Lemon restaurant
 * Includes form validation, accessibility features, and user-friendly error handling
 */
const BookingForm = ({ availableTimes, dispatch, submitForm }) => {
  // Form state
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: "",
    occasion: ""
  });

  // Validation state
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Get today's date for min date validation
  const today = new Date().toISOString().split('T')[0];

  /**
   * Validates the form data and returns error messages
   */
  const validateForm = () => {
    const newErrors = {};

    // Date validation
    if (!formData.date) {
      newErrors.date = "Please select a reservation date.";
    } else if (formData.date < today) {
      newErrors.date = "Please select a future date.";
    }

    // Time validation
    if (!formData.time) {
      newErrors.time = "Please select a reservation time.";
    }

    // Guests validation
    if (!formData.guests) {
      newErrors.guests = "Please specify the number of guests.";
    } else if (formData.guests < 1) {
      newErrors.guests = "Number of guests must be at least 1.";
    } else if (formData.guests > 10) {
      newErrors.guests = "Maximum 10 guests allowed for reservations.";
    }

    // Occasion validation (optional field, no validation needed)

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handles input changes and clears related errors
   */
  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ""
      }));
    }

    // Update available times when date changes
    if (field === 'date' && value) {
      dispatch(value);
    }
  };

  /**
   * Handles form submission with validation
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      // Show validation error message
      Swal.fire({
        icon: 'error',
        title: 'Validation Error',
        text: 'Please correct the errors in the form.',
        confirmButtonColor: '#495E57'
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Submit the form
      await submitForm(formData);

      // Show success message
      Swal.fire({
        icon: 'success',
        title: 'Reservation Submitted!',
        text: 'Your table reservation has been received. You will be redirected to the confirmation page.',
        confirmButtonColor: '#495E57',
        timer: 3000,
        timerProgressBar: true
      });
    } catch (error) {
      // Handle submission error
      Swal.fire({
        icon: 'error',
        title: 'Submission Failed',
        text: 'There was an error submitting your reservation. Please try again.',
        confirmButtonColor: '#495E57'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="booking-form-section" aria-labelledby="booking-form-title">
      <div className="booking-form-container">
        <h1 id="booking-form-title" className="booking-title">Make a Reservation</h1>
        <p className="booking-description">
          Reserve your table at Little Lemon. We look forward to serving you!
        </p>

        <form onSubmit={handleSubmit} className="booking-form" noValidate>
          <fieldset className="form-fieldset">
            <legend className="sr-only">Reservation Details</legend>

            {/* Date Field */}
            <div className="form-group">
              <label htmlFor="book-date" className="form-label">
                Choose Date <span className="required" aria-label="required">*</span>
              </label>
              <input
                id="book-date"
                type="date"
                min={today}
                value={formData.date}
                onChange={(e) => handleInputChange('date', e.target.value)}
                className={`form-input ${errors.date ? 'error' : ''}`}
                aria-describedby={errors.date ? "date-error" : undefined}
                aria-invalid={!!errors.date}
                required
              />
              {errors.date && (
                <span id="date-error" className="error-message" role="alert">
                  {errors.date}
                </span>
              )}
            </div>

            {/* Time Field */}
            <div className="form-group">
              <label htmlFor="book-time" className="form-label">
                Choose Time <span className="required" aria-label="required">*</span>
              </label>
              <select
                id="book-time"
                value={formData.time}
                onChange={(e) => handleInputChange('time', e.target.value)}
                className={`form-input ${errors.time ? 'error' : ''}`}
                aria-describedby={errors.time ? "time-error" : undefined}
                aria-invalid={!!errors.time}
                required
              >
                <option value="">Select a Time</option>
                {availableTimes.availableTimes && availableTimes.availableTimes.map(time => (
                  <option key={time} value={time}>{time}</option>
                ))}
              </select>
              {errors.time && (
                <span id="time-error" className="error-message" role="alert">
                  {errors.time}
                </span>
              )}
            </div>

            {/* Guests Field */}
            <div className="form-group">
              <label htmlFor="book-guests" className="form-label">
                Number of Guests <span className="required" aria-label="required">*</span>
              </label>
              <input
                id="book-guests"
                type="number"
                min="1"
                max="10"
                value={formData.guests}
                onChange={(e) => handleInputChange('guests', e.target.value)}
                className={`form-input ${errors.guests ? 'error' : ''}`}
                placeholder="1-10"
                aria-describedby={errors.guests ? "guests-error" : "guests-help"}
                aria-invalid={!!errors.guests}
                required
              />
              <span id="guests-help" className="help-text">
                Maximum 10 guests
              </span>
              {errors.guests && (
                <span id="guests-error" className="error-message" role="alert">
                  {errors.guests}
                </span>
              )}
            </div>

            {/* Occasion Field */}
            <div className="form-group">
              <label htmlFor="book-occasion" className="form-label">
                Occasion
              </label>
              <select
                id="book-occasion"
                value={formData.occasion}
                onChange={(e) => handleInputChange('occasion', e.target.value)}
                className="form-input"
              >
                <option value="">Select an Occasion (Optional)</option>
                <option value="birthday">Birthday</option>
                <option value="anniversary">Anniversary</option>
                <option value="business">Business Meeting</option>
                <option value="celebration">Celebration</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Submit Button */}
            <div className="form-actions">
              <button
                type="submit"
                className="submit-button"
                disabled={isSubmitting}
                aria-describedby="submit-help"
              >
                {isSubmitting ? 'Submitting...' : 'Make Your Reservation'}
              </button>
              <span id="submit-help" className="sr-only">
                Click to submit your reservation
              </span>
            </div>
          </fieldset>
        </form>
      </div>
    </section>
  );
};

export default BookingForm;
