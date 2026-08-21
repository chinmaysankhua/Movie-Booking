function BookingList(props){
    const deleteFunction = (id)=>{
        console.log("Delete",id)
        props.onDeleteBooking(id)
    }
    const editFunction = (id)=>{
        props.onEditBooking(id)
    }
    return (
        <ul>
           { props.bookings.map((item) => {
              return (
                <li key={item.id}>
                  {item.name} {item.seat}
                  <button type="button" onClick={()=> deleteFunction(item.id)} >Delete</button>
                  <button type="button" onClick={()=>editFunction(item.id)} >Edit</button>
                </li>
              );
            })}
        </ul>
    )
}

export default BookingList;