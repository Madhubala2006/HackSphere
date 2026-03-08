import React from "react";
import { useParams } from "react-router-dom";

function Room(){

const { type } = useParams();

return(

<div style={styles.container}>

<h1>{type === "telegram" ? "Telegram Community" : "WhatsApp Community"}</h1>

<p>
This is the official hackathon community where participants and mentors interact.
</p>

<p>
Click the link below to join the community.
</p>

<a
href={type === "telegram"
? "https://t.me/yourhackathongroup"
: "https://chat.whatsapp.com/yourgroup"}
target="_blank"
rel="noreferrer"
style={styles.link}
>
Join Now
</a>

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

link:{
display:"inline-block",
marginTop:"20px",
padding:"10px 20px",
background:"#22c55e",
color:"white",
textDecoration:"none",
borderRadius:"8px"
}

}

export default Room