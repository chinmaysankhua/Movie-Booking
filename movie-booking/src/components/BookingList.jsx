function BookingList(props) {

  const deleteFunction = (id) => {
    props.onDeleteBooking(id);
  };

  const editFunction = (id) => {
    props.onEditBooking(id);
  };

  return (
    <ul className="booking-list">

      {props.bookings.map((item) => {
        return (
          <li className="booking-item" key={item.id}>

            <div className="booking-info">
              <span className="user-name">
                {item.name}
              </span>

              <span className="seat-number">
                Seat {item.seat}
              </span>
            </div>

            <div className="button-group">

              <button
                className="edit-btn"
                type="button"
                onClick={() => editFunction(item.id)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                type="button"
                onClick={() => deleteFunction(item.id)}
              >
                Delete
              </button>

            </div>

          </li>
        );
      })}

    </ul>
  );
}

export default BookingList;