import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  const handleRegister = async () => {
    await axios.post("http://localhost:8080/api/user", { username });
    navigate("/");
  };

  return (
    <div>
      <h2>Register</h2>
      <input onChange={(e)=>setUsername(e.target.value)} placeholder="Username"/>
      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

export default Register;