import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(()=>{
    const username = localStorage.getItem("user");
    axios.get("http://localhost:8080/api/user/" + username)
      .then(res => setUser(res.data));
  }, []);

  return (
    <div>
      <h2>Profile</h2>
      {user && <p>{user.username}</p>}
    </div>
  );
}

export default Profile;