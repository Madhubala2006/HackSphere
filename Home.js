import Navbar from "../components/Navbar"
import { Link } from "react-router-dom"

function Home(){

return(

<div>

<Navbar/>

{/* HERO */}

<div className="text-center mt-24">

<h1 className="text-6xl font-bold mb-6 text-blue-400">
HackSphere
</h1>

<p className="text-xl mb-8 text-gray-300">
Build, collaborate and win hackathons in real-time.
</p>

<div>

<Link to="/register">

<button className="bg-blue-500 px-6 py-3 rounded-lg mr-4 hover:bg-blue-600">
Get Started
</button>

</Link>

<Link to="/login">

<button className="border px-6 py-3 rounded-lg hover:bg-gray-700">
Login
</button>

</Link>

</div>

</div>

{/* FEATURES */}

<div className="grid md:grid-cols-3 gap-10 p-16 mt-20">

<div className="bg-slate-800 p-6 rounded-lg shadow">

<h2 className="text-xl font-bold mb-2">
🚀 Create Hackathons
</h2>

<p className="text-gray-300">
Host coding competitions and manage participants easily.
</p>

</div>

<div className="bg-slate-800 p-6 rounded-lg shadow">

<h2 className="text-xl font-bold mb-2">
💬 Real-time Chat
</h2>

<p className="text-gray-300">
Collaborate with teammates instantly during hackathons.
</p>

</div>

<div className="bg-slate-800 p-6 rounded-lg shadow">

<h2 className="text-xl font-bold mb-2">
🏆 Submit Projects
</h2>

<p className="text-gray-300">
Submit projects and compete with other teams.
</p>

</div>

</div>

</div>

)

}

export default Home