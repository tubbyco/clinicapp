import { Link } from "react-router-dom";

function Welcome() {
  return (
    <div className="welcome-screen">
      <h1>Clinic App</h1>

      <h3 className="regular">With medical professionals.</h3>

      <Link to="/consultation" className="btn-primary">
        Book Appointment
      </Link>
    </div>
  );
}

export default Welcome;
