import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, CircleAlert } from "lucide-react";
import { BookingContext } from "../components/BookingContext";

function Booking() {
  const [fullname, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { bookingData, setBookingData } = useContext(BookingContext);

  function handleConfirmBooking() {
    if (!fullname || !email || !dateOfBirth) {
      setError("Please complete all required fields");
      return;
    }

    setError("");
    setBookingData({
      ...bookingData,
      fullName: fullname,
      email,
      dateOfBirth,
      notes,
    });
    navigate("/summary");
  }

  return (
    <div className="page-screen">
      <div className="header">
        <button
          className="icon-button"
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
        >
          <ArrowLeft size={24} />
        </button>

        <h2 className="title">Booking Details</h2>
      </div>

      <div className="booking-details">
        <div>
          <h4>Name</h4>
          <input
            value={fullname}
            onChange={(e) => {
              setFullName(e.target.value);
              setError("");
            }}
            placeholder="Full Name"
            className="detail-card"
          />
        </div>
        <div>
          <h4>Email</h4>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            placeholder="Email Address"
            className="detail-card"
          />
        </div>
        <div>
          <h4>Date of Birth</h4>
          <input
            type="date"
            value={dateOfBirth}
            onChange={(e) => {
              setDateOfBirth(e.target.value);
              setError("");
            }}
            className="date-input"
          />
        </div>
        <div>
          <h4>Additional Notes</h4>
          <textarea
            value={notes}
            onChange={(e) => {
              setNotes(e.target.value);
              setError("");
            }}
            placeholder="Any specific requirements or requests"
            className="notes-card"
          />
        </div>
      </div>

      <div className="bottom-actions">
        {error && (
          <p className="error-message">
            <CircleAlert size={18} />
            {error}
          </p>
        )}
        <button
          className="btn-primary"
          type="button"
          onClick={handleConfirmBooking}
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
}

export default Booking;
