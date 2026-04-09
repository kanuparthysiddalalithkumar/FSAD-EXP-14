import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    const res = await axios.get(`http://localhost:8080/api/user/` + username);
    if (res.data) {
      localStorage.setItem("user", username);
      navigate("/home");
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <input onChange={(e)=>setUsername(e.target.value)} placeholder="Username"/>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;