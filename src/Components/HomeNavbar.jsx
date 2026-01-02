import React from 'react'
import { Link, useNavigate } from 'react-router-dom';

const HomeNavbar = () => {

  const navigate = useNavigate()

  const logout = () => {
    sessionStorage.clear();
    navigate("/")
  }
  return (

  <nav className="navbar navbar-expand-lg navbar-dark bg-dark p-3">
  <div className="container-fluid">
    <Link className="navbar-brand text-dark  opacity-75 fw-bold bg-light p-1 px-4 rounded fs-6 border border-2 border-warning" to="/home">FISAT-LMS</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav ps-3 pe-4">
        <li className="nav-item pe-3">
          <Link className="nav-link active text-light" aria-current="page" to="/home">Home</Link>
        </li>
        <li className="nav-item pe-3">
          <Link className="nav-link text-light" to="/books">Books</Link>
        </li>
        <li className="nav- pe-3">
          <Link className="nav-link text-light" to="/myBooks">Assigned Books</Link>
        </li>
     
      </ul>
    </div>
      <button className="btn btn-outline-danger ms-auto" onClick={logout}>
    Logout
  </button>
  </div>
</nav>



  )
}

export default HomeNavbar