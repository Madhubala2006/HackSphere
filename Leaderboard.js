import React,{useEffect,useState} from "react";

function Leaderboard(){

const [data,setData] = useState([]);

useEffect(()=>{

fetch("http://localhost:5000/api/leaderboard")
.then(res=>res.json())
.then(d=>setData(d))

},[]);

return(

<div style={styles.container}>

<h1>Leaderboard</h1>

{data.map((d,i)=>(
<div key={i} style={styles.card}>

<h3>{d.project}</h3>

<p>Team: {d.team}</p>

<p>Score: {d.score}</p>

</div>
))}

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
marginTop:"15px",
borderRadius:"10px"
}

};

export default Leaderboard;