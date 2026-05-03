import React, { useReducer } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Booking from "./Booking";
import ConfirmedBooking from "./ConfirmedBooking";
import Header from "./Header";

/**
 * Main component manages the application routing and booking state
 * Handles API calls for available times and form submission
 */
const Main = () => {
    const navigate = useNavigate();

    /**
     * Seeded random number generator for consistent time slot generation
     * Based on date to ensure same times for same date
     */
    const seededRandom = function (seed) {
        const m = 2**35 - 31;
        const a = 185852;
        let s = seed % m;
        return function () {
            return (s = s * a % m) / m;
        };
    };

    /**
     * Fetches available time slots for a given date
     * Uses seeded random to ensure consistent results for same date
     */
    const fetchAPI = function(date) {
        try {
            let result = [];
            let random = seededRandom(date.getDate());

            // Generate time slots from 5:00 PM to 11:00 PM
            for(let i = 17; i <= 23; i++) {
                // Add hour slot with 50% probability
                if(random() < 0.5) {
                    result.push(`${i}:00`);
                }
                // Add half-hour slot with 50% probability
                if(random() < 0.5) {
                    result.push(`${i}:30`);
                }
            }

            // Ensure at least some times are available
            if (result.length === 0) {
                result = ["17:00", "18:00", "19:00", "20:00"];
            }

            return result;
        } catch (error) {
            console.error("Error fetching available times:", error);
            return ["17:00", "18:00", "19:00", "20:00"]; // Fallback times
        }
    };

    /**
     * Simulates API call for form submission
     * In a real app, this would send data to a backend service
     */
    const submitAPI = async function(formData) {
        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Simulate occasional API failure (5% chance)
            if (Math.random() < 0.05) {
                throw new Error("API submission failed");
            }

            console.log("Reservation submitted:", formData);
            return true;
        } catch (error) {
            console.error("Error submitting reservation:", error);
            throw error;
        }
    };

    // Initial state with today's available times
    const initialState = { availableTimes: fetchAPI(new Date()) };

    /**
     * Reducer function to update available times based on selected date
     */
    function updateTimes(state, date) {
        try {
            const selectedDate = new Date(date);
            return { availableTimes: fetchAPI(selectedDate) };
        } catch (error) {
            console.error("Error updating times:", error);
            return state; // Return current state on error
        }
    }

    const [state, dispatch] = useReducer(updateTimes, initialState);

    /**
     * Handles form submission and navigation
     */
    const submitForm = async (formData) => {
        try {
            const result = await submitAPI(formData);
            if (result) {
                navigate("/confirmed");
            }
        } catch (error) {
            throw error; // Re-throw to let BookingForm handle the error
        }
    };

    return(
        <main className="main" role="main">
            <Routes>
                <Route path="/" element={<Header />} />
                <Route
                    path="/booking"
                    element={
                        <Booking
                            availableTimes={state}
                            dispatch={dispatch}
                            submitForm={submitForm}
                        />
                    }
                />
                <Route path="/confirmed" element={<ConfirmedBooking />} />
            </Routes>
        </main>
    );
};

export default Main;