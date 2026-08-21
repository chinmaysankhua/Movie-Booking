import { useState, useEffect } from "react";

function BookingForm(props) {
  const [userName, setUserName] = useState("");
  const [seatNumber, setSeatNumber] = useState("");
  useEffect(() => {
    if (props.editBooking) {
      setUserName(props.editBooking.name);
      setSeatNumber(props.editBooking.seat);
    }else{
        setUserName("")
        setSeatNumber("")
    }
  }, [props.editBooking]);
  const userNameHandler = (event) => {
    setUserName(event.target.value);
  };
  const seatNumberHandler = (event) => {
    setSeatNumber(event.target.value);
  };
 const submitHandler = (event) => {
  event.preventDefault();
  if (!userName || !seatNumber) {
    return;
  }
 if (props.editBooking) {
  props.onUpdateBooking(
    props.editBooking.id,
    userName,
    seatNumber
  );
} else {
  props.onAddBooking(userName, seatNumber);
}
setUserName("");
setSeatNumber("");
};
  return (
    <>
      <form onSubmit={submitHandler}>
        <label htmlFor="username">User Name</label>
        <input
          type="text"
          id="username"
          value={userName}
          onChange={userNameHandler}
        />
        <label htmlFor="seatnumber">Seat Number</label>
        <input
          type="number"
          id="seatnumber"
          value={seatNumber}
          onChange={seatNumberHandler}
        />
        <button type="submit">{props.editBooking ? "Update" : "Add"}</button>
      </form>
    </>
  );
}
export default BookingForm;
