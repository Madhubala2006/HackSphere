import React,{useState} from "react";

function Chat(){

const [msg,setMsg] = useState("");
const [messages,setMessages] = useState([]);

const send = ()=>{

setMessages([...messages,msg]);
setMsg("");

};

return(

<div>

<div style={{height:"150px",overflowY:"scroll"}}>

{messages.map((m,i)=>(
<p key={i}>{m}</p>
))}

</div>

<input
value={msg}
onChange={e=>setMsg(e.target.value)}
placeholder="Ask mentor..."
/>

<button onClick={send}>Send</button>

</div>

)

}

export default Chat;