import React from 'react'
import { useNavigate } from 'react-router-dom';

const TeacherNavbar = () => {

  const navigate = useNavigate()

  const logout = () => {
    sessionStorage.clear();
    navigate("/")
  }
  return (
<nav className="navbar navbar-expand bg-dark px-4 py-3">
    <div className="text-gray fw-bold bg-secondary p-1 px-4 rounded">FISAT - LMS</div>
  <button className="btn btn-outline-danger ms-auto" onClick={logout}>
    Logout
  </button>
</nav>

  )
}

export default TeacherNavbar;