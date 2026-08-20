import { useState } from "react";
import BookingForm from "./components/BookingForm";
import "./App.css";
import SearchSlot from "./components/SearchSlot";
import BookingList from "./components/BookingList";

let globalCounter = 0;
function App() {
  const [bookings, setBookings] = useState([]);
  const [searchSeat, setSearchSeat] = useState("");
  const handleAddBooking = (name, seat) => {
    const isBooked = bookings.some((booked) => {
      return booked.seat === seat;
    });
    if (isBooked) {
      alert("Please book another number");
      return;
    }
    globalCounter += 1;
    const newBooking = {
      id: globalCounter,
      name: name,
      seat: seat,
    };
    setBookings((prevState) => {
      return [...prevState, newBooking];
    });
  };

  const searchHandler = (seatNumber) => {
    setSearchSeat(seatNumber);
  };
  const filteredBookings = bookings.filter((item) => {
    return item.seat === searchSeat;
  });
  let totalBooking = bookings.length;
   const displayBookings=  searchSeat ? filteredBookings : bookings;
  return (
    <div>
       <h3>Movie Booking</h3>
       <span>Total Booking :{totalBooking}</span><br></br>
      <SearchSlot onSearch={searchHandler} />
      <BookingForm onAddBooking={handleAddBooking} />
      
        {/* {searchSeat
          ? filteredBookings.map((filterItem) => {
              return (
                <li key={filterItem.id}>
                  {filterItem.name} {filterItem.seat}
                </li>
              );
            })
          : bookings.map((item) => {
              return (
                <li key={item.id}>
                  {item.name} {item.seat}
                </li>
              );
            })} */}
           
            <BookingList bookings={displayBookings} />
    </div>
  );
}

export default App;
