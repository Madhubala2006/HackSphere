import {useState} from "react"
import {useNavigate} from "react-router-dom"

function Login(){

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const navigate = useNavigate()

const login = async ()=>{

const res = await fetch("http://localhost:5000/api/login",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({email,password})
})

const data = await res.json()

if(data.success){
navigate("/dashboard")
}else{
alert("Login Failed")
}

}

return(

<div className="text-center mt-20">

<h2 className="text-2xl mb-4">Login</h2>

<input
className="border p-2 mb-3 text-black"
placeholder="Email"
onChange={e=>setEmail(e.target.value)}
/>

<br/>

<input
className="border p-2 mb-3 text-black"
type="password"
placeholder="Password"
onChange={e=>setPassword(e.target.value)}
/>

<br/>

<button
className="bg-blue-500 text-white px-6 py-2"
onClick={login}
>
Login
</button>

</div>

)

}

export default Login