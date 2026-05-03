import React from "react";
import { Link } from "react-router-dom";

/**
 * ConfirmedBooking component displays booking confirmation
 * Provides user feedback and navigation options
 */
const ConfirmedBooking = () => {
    return(
        <section className="confirmation-section" aria-labelledby="confirmation-title">
            <div className="confirmation-container">
                <div className="confirmation-content">
                    <div className="confirmation-icon" aria-hidden="true">
                        ✓
                    </div>
                    <h1 id="confirmation-title" className="confirmation-title">
                        Booking has been <span className="highlight">confirmed!</span>
                    </h1>
                    <p className="confirmation-message">
                        Thank you for choosing Little Lemon. We look forward to serving you!
                    </p>
                    <p className="confirmation-details">
                        You will receive a confirmation email with your reservation details shortly.
                        If you need to make any changes, please contact us directly.
                    </p>
                    <div className="confirmation-actions">
                        <Link to="/" className="btn-primary">
                            Return to Home
                        </Link>
                        <Link to="/booking" className="btn-secondary">
                            Make Another Reservation
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ConfirmedBooking;