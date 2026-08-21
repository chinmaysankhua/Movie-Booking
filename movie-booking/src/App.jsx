import { useState } from "react";
import BookingForm from "./components/BookingForm";
import "./App.css";
import SearchSlot from "./components/SearchSlot";
import BookingList from "./components/BookingList";

let globalCounter = 0;
function App() {
  const [bookings, setBookings] = useState([]);
  const [searchSeat, setSearchSeat] = useState("");
  const [editBooking,setEditBooking] = useState(null)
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
   const handleDeleteBooking = (bookingId)=>{
    setBookings((prevBookings)=>{
      return prevBookings.filter((item)=>{
        return item.id !== bookingId
      })
    })
   }
   const handleEditBooking = (bookingId)=>{
    const edit = bookings.find((item)=>item.id===bookingId)
    console.log(edit)
    setEditBooking(edit)
   }
   const handleUpdateBooking=(bookingId, name, seat)=>{
    const checkBook = bookings.some((booked) => {
  return booked.seat === seat && booked.id !== bookingId;
});
  if(checkBook){
    return alert("Seat is already occupied")
  }else{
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
  setEditBooking(null);
}
   }
  return (
    <div>
       <h3>Movie Booking</h3>
       <span>Total Booking :{totalBooking}</span><br></br>
      <SearchSlot onSearch={searchHandler} />
      <BookingForm onAddBooking={handleAddBooking} editBooking={editBooking} onUpdateBooking={handleUpdateBooking} />
      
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
           
            <BookingList bookings={displayBookings}  onDeleteBooking={handleDeleteBooking} onEditBooking={handleEditBooking} />
    </div>
  );
}

export default App;
