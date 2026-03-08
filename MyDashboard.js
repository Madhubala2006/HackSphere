import React, { useEffect, useState } from "react";

function MyDashboard(){

const [joined,setJoined] = useState([]);

useEffect(()=>{

fetch("http://localhost:5000/api/myhackathons")
.then(res=>res.json())
.then(data=>setJoined(data))

},[]);

return(

<div style={styles.container}>

<h1>My Personal Dashboard</h1>

<h2>Joined Hackathons</h2>

{joined.length === 0 ? (

<p>You have not joined any hackathons yet.</p>

) : (

joined.map((h)=>(
<div key={h.id} style={styles.card}>

<h3>{h.title}</h3>

<p>Deadline: {h.deadline}</p>

<p>Participants: {h.participants}</p>

</div>
))

)}

</div>

)

}

const styles={

container:{
padding:"40px",
background:"#0f172a",
color:"white",
minHeight:"100vh"
},

card:{
background:"#1e293b",
padding:"20px",
marginTop:"20px",
borderRadius:"10px"
}

}

export default MyDashboard;