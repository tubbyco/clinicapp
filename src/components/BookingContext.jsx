import { createContext, useState } from "react";

export const BookingContext = createContext();

export function BookingProvider({ children }) {
  const [bookingData, setBookingData] = useState({
    consultationType: "",
    date: "",
    time: "",
    fullName: "",
    email: "",
    dateOfBirth: "",
    notes: "",
  });

  return (
    <BookingContext.Provider
      value={{
        bookingData,
        setBookingData,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}
