import { createContext, useContext, useState } from "react";

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [selectedTrain, setSelectedTrain] = useState(null);
  const [selectedWagon, setSelectedWagon] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookings, setBookings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("ukrzaliznytsia_bookings")) || [];
    } catch {
      return [];
    }
  });

  const toggleSeat = (seat) => {
    setSelectedSeats((prev) =>
      prev.find((s) => s.id === seat.id)
        ? prev.filter((s) => s.id !== seat.id)
        : [...prev, seat]
    );
  };

  const clearSelection = () => {
    setSelectedSeats([]);
    setSelectedWagon(null);
  };

  const saveBooking = (booking) => {
    const updated = [...bookings, booking];
    setBookings(updated);
    localStorage.setItem("ukrzaliznytsia_bookings", JSON.stringify(updated));
  };

  return (
    <BookingContext.Provider
      value={{
        selectedTrain,
        setSelectedTrain,
        selectedWagon,
        setSelectedWagon,
        selectedSeats,
        toggleSeat,
        clearSelection,
        bookings,
        saveBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  return useContext(BookingContext);
}
