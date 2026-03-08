import {useState} from "react"
import {useNavigate} from "react-router-dom"

function Register(){

const [name,setName]=useState("")
const [email,setEmail]=useState("")
const [password,setPassword]=useState("")

const navigate = useNavigate()

const register = async ()=>{

const res = await fetch("http://localhost:5000/api/register",{

method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({name,email,password})

})

const data = await res.json()

if(data.success){
navigate("/login")
}else{
alert("User exists")
}

}

return(

<div className="text-center mt-20">

<h2 className="text-2xl mb-4">Register</h2>

<input
className="border p-2 text-black"
placeholder="Name"
onChange={e=>setName(e.target.value)}
/>

<br/><br/>

<input
className="border p-2 text-black"
placeholder="Email"
onChange={e=>setEmail(e.target.value)}
/>

<br/><br/>

<input
className="border p-2 text-black"
type="password"
placeholder="Password"
onChange={e=>setPassword(e.target.value)}
/>

<br/><br/>

<button
className="bg-green-500 text-white px-6 py-2"
onClick={register}
>
Register
</button>

</div>

)

}

export default Register