import React, { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import api from "./api";
import Leader from './Components/Leader';
import Nav from './Components/Nav';
import Land from './Components/Land';
import Register from './Components/Register';
import Home from './Components/Home';
import Lists from './Components/Lists';
import Profile from './Components/Profile';
import ProjectMain from './Components/ProjectMain';
import CreateProject from './Components/CreateProject';
import SeeMore from './Components/SeeMore';
import JoinedComm from './Components/JoinedComm';
import ParticipantsComm from './Components/ParticipantsComm';
export const url="https://collab-sphere-beta.vercel.app"


function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const timeout = setTimeout(() => {
    console.log("Auth timeout – forcing UI to load");
    setLoading(false);
  }, 5000);

  const getUser = async () => {
    try {
      const res = await api.get("/auth/login/success");
      setUser(res.data);
    } catch {
      setUser(null);
    } finally {
      clearTimeout(timeout);
      setLoading(false);
    }
  };

  getUser();
}, []);


  if (loading) {
    return <div>Loading...</div>;
  }
  return (
    <Routes>
      <Route
        path="/"
        element={
          user === null
            ? <Land user={user} />
            : user.profileExists
            ? <Land user={user.user} />
            : <Navigate to="/register" />
        }
      />

      <Route
        path="/register"
        element={user === null ? <Navigate to="/" /> : <Register user={user.user} setUser={setUser} />}
      />

      <Route path="/app" element={<Home user={user} />}>
        <Route path="home" element={user === null ? <Navigate to="/" /> : <Lists user={user} />} />
        <Route path="leader" element={user === null ? <Navigate to="/" /> : <Leader user={user} />} />
        <Route path="communities/joined" element={user === null ? <Navigate to="/" /> : <JoinedComm user={user} />} />
        <Route path="communities/joined/:id/members" element={user === null ? <Navigate to="/" /> : <ParticipantsComm user={user} />} />
        <Route path="profile/:id" element={<Profile user={user} />} />
        <Route path="project" element={user === null ? <Navigate to="/" /> : <ProjectMain user={user} />} />
        <Route path="project/new" element={user === null ? <Navigate to="/" /> : <CreateProject user={user} />} />
        <Route path="project/:id" element={user === null ? <Navigate to="/" /> : <SeeMore user={user} />} />
      </Route>
    </Routes>
  );
}

export default App;