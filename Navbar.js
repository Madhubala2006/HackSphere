import { Link } from "react-router-dom"

function Navbar(){

return(

<div className="flex justify-between items-center p-5 bg-slate-900 shadow">

<h1 className="text-2xl font-bold text-blue-400">
HackSphere
</h1>

<div className="space-x-6">

<Link to="/" className="hover:text-blue-400">
Home
</Link>

<Link to="/login" className="hover:text-blue-400">
Login
</Link>

<Link to="/register" className="hover:text-blue-400">
Register
</Link>

</div>

</div>

)

}

export default Navbar