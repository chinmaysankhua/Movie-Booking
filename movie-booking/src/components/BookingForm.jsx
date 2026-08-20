import React,{useState} from "react";

function BookingForm(props){
    const [userName,setUserName] = useState("")
    const [seatNumber,setSeatNumber] = useState("")

    const userNameHandler = (event)=>{
        setUserName(event.target.value)
    }
    const seatNumberHandler = (event)=>{
        setSeatNumber(event.target.value)
    }
    const submitHandler = (event)=>{
        event.preventDefault()
        if(userName && seatNumber){
            props.onAddBooking(userName,seatNumber)
        }
    }
    return (
        <>
            <form onSubmit={submitHandler}>
            <label htmlFor="username">User Name</label>
            <input type="text" id="username" value={userName} onChange={userNameHandler} />
            <label htmlFor="seatnumber">Seat Number</label>
            <input type="number" id="seatnumber" value={seatNumber} onChange={seatNumberHandler} />
            <button type="submit">Add</button>
            </form>
        </>
    )
}
export default BookingForm;