import { useState } from "react"

function CreateHackathon(){

const [title,setTitle] = useState("")
const [description,setDescription] = useState("")
const [deadline,setDeadline] = useState("")
const [organizer,setOrganizer] = useState("")
const [email,setEmail] = useState("")
const [telegram,setTelegram] = useState("")
const [whatsapp,setWhatsapp] = useState("")

const create = async ()=>{

const res = await fetch("http://localhost:5000/api/createHackathon",{

method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({
title,
description,
deadline,
organizer,
email,
telegram,
whatsapp
})

})

const data = await res.json()

if(data.success){
alert("Hackathon Created Successfully")
}else{
alert("Error creating hackathon")
}

}

return(

<div className="text-center mt-10">

<h2 className="text-2xl mb-5">Create Hackathon</h2>

<input className="border p-2 text-black" placeholder="Hackathon Title" onChange={e=>setTitle(e.target.value)}/>

<br/><br/>

<textarea className="border p-2 text-black" placeholder="Description" onChange={e=>setDescription(e.target.value)}/>

<br/><br/>

<input className="border p-2 text-black" placeholder="Deadline" onChange={e=>setDeadline(e.target.value)}/>

<br/><br/>

<input className="border p-2 text-black" placeholder="Organizer Name" onChange={e=>setOrganizer(e.target.value)}/>

<br/><br/>

<input className="border p-2 text-black" placeholder="Contact Email" onChange={e=>setEmail(e.target.value)}/>

<br/><br/>

<input className="border p-2 text-black" placeholder="Telegram Link" onChange={e=>setTelegram(e.target.value)}/>

<br/><br/>

<input className="border p-2 text-black" placeholder="WhatsApp Link" onChange={e=>setWhatsapp(e.target.value)}/>

<br/><br/>

<button className="bg-purple-600 text-white px-6 py-2" onClick={create}>
Create Hackathon
</button>

</div>

)

}

export default CreateHackathon