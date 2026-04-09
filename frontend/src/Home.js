import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div>
      <h2>Home</h2>
      <button onClick={()=>navigate("/profile")}>Profile</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Home;