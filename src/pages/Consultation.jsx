import { useContext, useState } from "react";
import { ArrowLeft, CircleAlert } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BookingContext } from "../components/BookingContext";

function Consultation() {
  const [selected, setSelected] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { setBookingData } = useContext(BookingContext);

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
        <h2>Consultation Type</h2>
      </div>

      <div className="consultation-options">
        <div
          className={`consultation-card ${
            selected === "clinic" ? "selected" : ""
          }`}
          onClick={() => {
            setSelected(selected === "clinic" ? "" : "clinic");
            setError("");
          }}
        >
          <input
            type="radio"
            name="consultation"
            value="clinic"
            checked={selected === "clinic"}
            onChange={() => setSelected("clinic")}
          />

          <div>
            <h3>In-Clinic Visit</h3>
            <p>Visit doctor at clinic</p>
          </div>
        </div>

        <div
          className={`consultation-card ${
            selected === "video" ? "selected" : ""
          }`}
          onClick={() => {
            setSelected(selected === "video" ? "" : "video");
            setError("");
          }}
        >
          <input
            type="radio"
            name="consultation"
            value="video"
            checked={selected === "video"}
            onChange={() => setSelected("video")}
          />

          <div>
            <h3>Video Consultation</h3>
            <p>Consult from home</p>
          </div>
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
          onClick={() => {
            if (!selected) {
              setError("Please make a selection");
              return;
            }

            setError("");
            setBookingData((current) => ({
              ...current,
              consultationType: selected,
            }));
            navigate("/datetime");
          }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}

export default Consultation;
