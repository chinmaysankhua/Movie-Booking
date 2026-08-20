function SearchSlot(props){
    const seatSubmitHandler = (event)=>{
        
        props.onSearch(event.target.value)
    }
    return (
        <>
           
            <label htmlFor="search" >Find Slot</label>
            <input type="number" id="search" onChange={seatSubmitHandler} />
        
        </>
    )
}

export default SearchSlot;