function Navbar(){

return(

<nav style={{
background:"#000",
color:"white",
padding:"15px",
display:"flex",
justifyContent:"space-between"
}}>

<h2 style={{color:"#ff3c3c"}}>Flex Culture</h2>

<div>
<a style={{margin:"10px",color:"white"}}>Home</a>
<a style={{margin:"10px",color:"white"}}>Programs</a>
<a style={{margin:"10px",color:"white"}}>Pricing</a>
<a style={{margin:"10px",color:"white"}}>Contact</a>
</div>

</nav>

)

}

export default Navbar