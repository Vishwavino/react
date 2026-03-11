import {useState} from "react"

function Booking(){

const[name,setName]=useState("")
const[plan,setPlan]=useState("")
const[result,setResult]=useState("")

function handleBooking(){

setResult("Membership Booked for "+name+" ("+plan+" Plan)")

}

return(

<div style={{padding:"60px",textAlign:"center"}}>

<h2>Gym Membership Booking</h2>

<input
type="text"
placeholder="Enter Name"
value={name}
onChange={(e)=>setName(e.target.value)}
style={{padding:"10px",margin:"10px"}}
/>

<br/>

<select
value={plan}
onChange={(e)=>setPlan(e.target.value)}
style={{padding:"10px",margin:"10px"}}
>

<option value="">Select Plan</option>
<option>Basic - ₹999</option>
<option>Standard - ₹2999</option>
<option>Premium - ₹7999</option>

</select>

<br/>

<button
onClick={handleBooking}
style={{
background:"red",
color:"white",
padding:"10px 25px",
border:"none"
}}
>

Book Membership

</button>

<h3 style={{marginTop:"20px"}}>{result}</h3>

</div>

)

}

export default Booking