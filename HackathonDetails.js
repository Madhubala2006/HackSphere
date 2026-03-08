import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Chat from "../components/Chat";

function HackathonDetails() {

const { id } = useParams();

const [hackathon,setHackathon] = useState({});
const [participants,setParticipants] = useState(0);
const [joined,setJoined] = useState(false);

const [idea,setIdea] = useState("");
const [repo,setRepo] = useState("");
const [file,setFile] = useState(null);

useEffect(()=>{

fetch(`http://localhost:5000/api/hackathons/${id}`)
.then(res=>res.json())
.then(data=>setHackathon(data));

fetch(`http://localhost:5000/api/participants/${id}`)
.then(res=>res.json())
.then(data=>setParticipants(data.count));

},[id]);



/* JOIN HACKATHON */

const joinHackathon = async () => {

await fetch("http://localhost:5000/api/join",{
method:"POST",
headers:{ "Content-Type":"application/json"},
body:JSON.stringify({ hackathonId:id })
});

setJoined(true);

alert("You successfully joined the hackathon!");

};



/* SUBMIT PROJECT */

const submitProject = async () => {

const formData = new FormData();

formData.append("hackathonId",id);
formData.append("idea",idea);
formData.append("repo",repo);
formData.append("file",file);

await fetch("http://localhost:5000/api/submit",{
method:"POST",
body:formData
});

alert("Project submitted successfully!");

};



return(

<div style={styles.container}>

<h1 style={styles.title}>{hackathon.title}</h1>

<p style={styles.deadline}>
Deadline: {hackathon.deadline}
</p>

<p style={styles.desc}>
{hackathon.description}
</p>


<div style={styles.section}>

<h3>Allowed Tools</h3>
<p>React, Node.js, Python, AI APIs, Firebase</p>

<h3>Platforms</h3>
<p>Web Apps, Mobile Apps, AI Tools, SaaS Platforms</p>

</div>


<p style={styles.participants}>
Participants Joined: {participants}
</p>



{/* JOIN BUTTON */}

{!joined && (

<button style={styles.joinBtn} onClick={joinHackathon}>
Join Hackathon
</button>

)}



{/* AFTER JOIN */}

{joined && (

<div style={styles.afterJoin}>

<h2>Hackathon Resources</h2>

<div style={styles.links}>

<a
href="https://meet.google.com/abc-defg-hij"
target="_blank"
rel="noreferrer"
>
Join Meeting
</a>

<a
href="https://t.me/reactdeveloperscommunity"
target="_blank"
rel="noreferrer"
>
Telegram Group
</a>

<a
href="https://chat.whatsapp.com/FakeExampleInvite123"
target="_blank"
rel="noreferrer"
>
WhatsApp Channel
</a>

</div>


<h2 style={{marginTop:"30px"}}>Submit Your Project</h2>

<input
style={styles.input}
placeholder="Describe your project idea"
value={idea}
onChange={(e)=>setIdea(e.target.value)}
/>

<input
style={styles.input}
placeholder="GitHub Repository Link"
value={repo}
onChange={(e)=>setRepo(e.target.value)}
/>

<input
type="file"
style={styles.input}
onChange={(e)=>setFile(e.target.files[0])}
/>

<button style={styles.submitBtn} onClick={submitProject}>
Submit Project
</button>


<h2 style={{marginTop:"40px"}}>Mentor Chat</h2>

<Chat/>

</div>

)}

</div>

);

}



const styles = {

container:{
padding:"40px",
background:"#0f172a",
color:"white",
minHeight:"100vh"
},

title:{
color:"#38bdf8",
fontSize:"36px"
},

deadline:{
color:"#ef4444",
fontWeight:"bold",
marginTop:"10px"
},

desc:{
marginTop:"20px",
lineHeight:"1.7"
},

section:{
marginTop:"25px",
background:"#1e293b",
padding:"20px",
borderRadius:"10px"
},

participants:{
marginTop:"20px",
color:"#22c55e"
},

joinBtn:{
marginTop:"20px",
padding:"12px 25px",
background:"#3b82f6",
border:"none",
color:"white",
borderRadius:"8px",
cursor:"pointer"
},

afterJoin:{
marginTop:"30px",
background:"#1e293b",
padding:"25px",
borderRadius:"10px"
},

links:{
display:"flex",
gap:"20px",
marginTop:"10px"
},

input:{
display:"block",
width:"100%",
marginTop:"10px",
padding:"10px",
borderRadius:"6px",
border:"none"
},

submitBtn:{
marginTop:"15px",
padding:"10px 20px",
background:"#22c55e",
border:"none",
color:"white",
borderRadius:"6px",
cursor:"pointer"
}

};

export default HackathonDetails;