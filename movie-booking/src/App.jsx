import { useState, useEffect } from "react";
import BookingForm from "./components/BookingForm";
import "./App.css";
import SearchSlot from "./components/SearchSlot";
import BookingList from "./components/BookingList";

function App() {
  // Load bookings from localStorage when the app starts
  const [bookings, setBookings] = useState(() => {
    const storedBookings = localStorage.getItem("bookings");

    return storedBookings ? JSON.parse(storedBookings) : [];
  });

  const [searchSeat, setSearchSeat] = useState("");
  const [editBooking, setEditBooking] = useState(null);
  const [error, setError] = useState("");

  // Save bookings whenever bookings changes
  useEffect(() => {
    localStorage.setItem("bookings", JSON.stringify(bookings));
  }, [bookings]);

  const handleAddBooking = (name, seat) => {
    const isBooked = bookings.some((booked) => {
      return booked.seat === seat;
    });

    if (isBooked) {
      setError(
        `Seat ${seat} is already occupied. Please choose another seat.`
      );
      return;
    }

    const nextId =
      bookings.length === 0
        ? 1
        : Math.max(...bookings.map((booking) => booking.id)) + 1;

    const newBooking = {
      id: nextId,
      name: name,
      seat: seat,
    };

    setBookings((prevBookings) => {
      return [...prevBookings, newBooking];
    });

    setError("");
  };

  const searchHandler = (seatNumber) => {
    setSearchSeat(seatNumber);
  };

  const filteredBookings = bookings.filter((item) => {
    return item.seat === searchSeat;
  });

  const totalBooking = bookings.length;

  const displayBookings = searchSeat
    ? filteredBookings
    : bookings;

  const handleDeleteBooking = (bookingId) => {
    setBookings((prevBookings) => {
      return prevBookings.filter((item) => {
        return item.id !== bookingId;
      });
    });

    setError("");
  };

  const handleEditBooking = (bookingId) => {
    const edit = bookings.find((item) => {
      return item.id === bookingId;
    });

    setEditBooking(edit);
    setError("");
  };

  const handleUpdateBooking = (bookingId, name, seat) => {
    const checkBook = bookings.some((booked) => {
      return (
        booked.seat === seat &&
        booked.id !== bookingId
      );
    });

    if (checkBook) {
      setError(
        `Seat ${seat} is already occupied. Please choose another seat.`
      );

      return;
    }

    setBookings((prevBookings) => {
      return prevBookings.map((item) => {
        if (item.id === bookingId) {
          return {
            ...item,
            name: name,
            seat: seat,
          };
        }

        return item;
      });
    });

    setError("");
    setEditBooking(null);
  };

  return (
  <div className="app">
    <div className="booking-container">

      <h1 className="title">🎬 Movie Booking</h1>

      <div className="total-booking">
        Total Bookings: <strong>{totalBooking}</strong>
      </div>

      <div className="search-section">
        <SearchSlot onSearch={searchHandler} />
      </div>

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      <div className="form-section">
        <BookingForm
          onAddBooking={handleAddBooking}
          editBooking={editBooking}
          onUpdateBooking={handleUpdateBooking}
        />
      </div>

      <div className="list-section">
        <h2>Booked Seats</h2>

        <BookingList
          bookings={displayBookings}
          onDeleteBooking={handleDeleteBooking}
          onEditBooking={handleEditBooking}
        />
      </div>

    </div>
  </div>
);
}

export default App;