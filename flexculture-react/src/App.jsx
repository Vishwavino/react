import "./App.css"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Programs from "./components/Programs"
import Booking from "./components/Booking"
import Footer from "./components/Footer"

function App() {

return(
<div style={{textAlign:"center"}}>

<h1>Flex Culture Gym</h1>

<p>Welcome to our Fitness Studio</p>

<button>Join Membership</button>

<Navbar/>
<Hero/>
<Programs/>
<Booking/>
<Footer/>

</div>

)

}
export default App