import { useContext } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BookingContext } from "../components/BookingContext";
import clinicIcon from "../assets/clinic-icon.svg";
import calendarIcon from "../assets/calendar-icon.svg";
import clockIcon from "../assets/clock-icon.svg";

function Summary() {
  const navigate = useNavigate();
  const { bookingData } = useContext(BookingContext);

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
        <h2>Booking Summary</h2>
      </div>

      <div className="summary-card">
        <div className="summary-text">
          <p>Full Name</p>
          <h3>{bookingData.fullName}</h3>
          <p>Email</p>
          <h3>{bookingData.email}</h3>
          <p>Date of Birth</p>
          <h3>{bookingData.dateOfBirth}</h3>
        </div>

        <hr className="summary-divider" />

        <div className="summary-details">
          <div className="summary-row">
            <img src={clinicIcon} alt="Clinic" />
            <h3>{bookingData.consultationType}</h3>
          </div>

          <div className="summary-row">
            <img src={calendarIcon} alt="Calendar" />
            <h3>{bookingData.date}</h3>
          </div>

          <div className="summary-row">
            <img src={clockIcon} alt="Clock" />

            <h3>{bookingData.time}</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Summary;
