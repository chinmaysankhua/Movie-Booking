function SearchSlot(props) {

  const seatSubmitHandler = (event) => {
    props.onSearch(event.target.value);
  };

  return (
    <div className="search-box">

      <label htmlFor="search">
        🔍 Find Seat
      </label>

      <input
        type="number"
        id="search"
        placeholder="Search seat number"
        onChange={seatSubmitHandler}
      />

    </div>
  );
}

export default SearchSlot;