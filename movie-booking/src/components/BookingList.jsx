function BookingList(props){

    return (
        <ul>
           { props.bookings.map((item) => {
              return (
                <li key={item.id}>
                  {item.name} {item.seat}
                </li>
              );
            })}
        </ul>
    )
}

export default BookingList;