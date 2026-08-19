import React from "react";
import Child from "./components/propschild";
import "./App.css";

function App() {
  const users = [
    {
      id: 1,
      name: "supriya",
      age: 23,
      city: "Hyderabad",
      mobile: "7654321891",
      email: "supriya@gmail.com",
      occupation: "Software Developer",
      address: "Madhapur, Hyderabad",
    },
    {
      id: 2,
      name: "Priya",
      age: 23,
      city: "Bangalore",
      mobile: "7654321891",
      email: "priya@gmail.com",
      occupation: "UI/UX Designer",
      address: "Benz Circle, Bangalore",
    },
    {
      id: 3,
      name: "Vishnu",
      age: 28,
      city: "Bangalore",
      mobile: "7654321891",
      email: "vishnu@gmail.com",
      occupation: "Data Analyst",
      address: "Whitefield, Bangalore",
    },
    {
      id: 4,
      name: "Vyshu",
      age: 26,
      city: "Chennai",
      mobile: "7654321891",
      email: "Vyshu@gmail.com",
      occupation: "Project Manager",
      address: "Anna Nagar, Chennai",
    },
    {
      id: 5,
      name: "sai",
      age: 30,
      city: "Mumbai",
      mobile: "7654321891",
      email: "sai@gmail.com",
      occupation: "Full Stack Developer",
      address: "mumbai, Mumbai",
    },
  ];

  return (
    <div className="app">
      <h1>User Profiles</h1>
      <p className="subtitle"></p>
      <div className="user-container">
        {users.map((user) => (
         <Child key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

export default App;