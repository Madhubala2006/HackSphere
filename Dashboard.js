import React from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  const hackathons = [
    {
      id: 1,
      name: "AI Innovation Hackathon",
      organizer: "OpenAI Community",
      prize: "$5000",
      deadline: "April 10 2026"
    },
    {
      id: 2,
      name: "Web3 Future Hackathon",
      organizer: "Ethereum Devs",
      prize: "$8000",
      deadline: "May 1 2026"
    },
    {
      id: 3,
      name: "Startup Builder Hackathon",
      organizer: "YCombinator",
      prize: "$10000",
      deadline: "May 15 2026"
    }
  ];

  return (
    <div style={{ padding: "40px" }}>

      <h1>Available Hackathons</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px,1fr))",
        gap: "25px",
        marginTop: "30px"
      }}>

        {hackathons.map((hack) => (

          <div key={hack.id} style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "10px"
          }}>

            <h2>{hack.name}</h2>

            <p>Organizer: {hack.organizer}</p>

            <p>Prize Pool: {hack.prize}</p>

            <p>Deadline: {hack.deadline}</p>

            <button
              onClick={() => navigate(`/hackathon/${hack.id}`)}
              style={{
                marginTop: "10px",
                padding: "10px",
                background: "#22c55e",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              View Details
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Dashboard;