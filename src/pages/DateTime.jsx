import { useContext, useState } from "react";
import { ArrowLeft, CircleAlert } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BookingContext } from "../components/BookingContext";

function DateTime() {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [period, setPeriod] = useState("AM");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const dates = [
    "Tuesday, 26 May",
    "Wednesday, 27 May",
    "Thursday, 28 May",
    "Friday, 29 May",
  ];
  const am = ["09:00am", "09:30am", "10:00am", "10:30am", "11:00am", "11:30am"];
  const pm = ["13:00pm", "13:30pm", "14:00pm", "14:30pm", "15:00pm", "15:30am"];
  const { bookingData, setBookingData } = useContext(BookingContext);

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
        <h2>Select Date</h2>
      </div>
      <div>
        {dates.map((date) => (
          <div
            className={`date-card ${selectedDate === date ? "selected" : ""}`}
            key={date}
            onClick={() => {
              setSelectedDate(selectedDate === date ? "" : date);
              setError("");
            }}
          >
            <h4>{date}</h4>
          </div>
        ))}
      </div>

      <div className="section">
        <h2 className="title">Select Time</h2>
        <select value={period} onChange={(e) => setPeriod(e.target.value)}>
          <option value="AM">AM</option>
          <option value="PM">PM</option>
        </select>
      </div>
      <div className="time-container">
        {(period === "AM" ? am : pm).map((time) => (
          <div
            className={`time-card ${selectedTime === time ? "selected" : ""}`}
            key={time}
            onClick={() => {
              setSelectedTime(selectedTime === time ? "" : time);
              setError("");
            }}
          >
            {time}
          </div>
        ))}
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
          onClick={() => {
            if (!selectedDate || !selectedTime) {
              setError("Please select a date and time");
              return;
            }

            setBookingData({
              ...bookingData,
              date: selectedDate,
              time: selectedTime,
            });

            setError("");
            navigate("/booking");
          }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}

export default DateTime;
