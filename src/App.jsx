import { Route, Routes } from "react-router-dom";
import Welcome from "./pages/Welcome.jsx";
import Consultation from "./pages/Consultation.jsx";
import DateTime from "./pages/DateTime.jsx";
import Booking from "./pages/Booking.jsx";
import Summary from "./pages/Summary.jsx";
import { BookingProvider } from "./components/BookingContext.jsx";

function App() {
  return (
    <div className="phone-container">
      <BookingProvider>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/consultation" element={<Consultation />} />
          <Route path="/datetime" element={<DateTime />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/summary" element={<Summary />} />
        </Routes>
      </BookingProvider>
    </div>
  );
}

export default App;
