import React, { useContext, useState } from 'react'
import { Link, useNavigate, NavLink } from 'react-router-dom'
import { AuthContext } from '../contextApi/AuthContextProvider';
import './Navbar.css'

const Navbar = () => {

  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();


  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('loggedIn');
    navigate('/login')
  }
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark shadow navbar-section">
        <div className="container">

          <Link className="navbar-brand fw-bold fs-3" to="/">
            <img
              src="/images/messmate-logo.png"
              alt="MessMate Logo"
              style={{ width: "200px", height: "65px", objectFit: "contain" }}
            />
          </Link>

          <button
            className="navbar-toggler"
            data-bs-toggle="collapse"
            data-bs-target="#navbarMenu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarMenu">

            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3 nav-links">

              {/* ADMIN PAGES */}
              {user?.role === "admin" && (
                <>
                  <li className="nav-item ">
                    <NavLink to="/admin" className="nav-link">
                      Dashboard
                    </NavLink>
                  </li>

                  <li className="nav-item">
                    <NavLink to="/students" className="nav-link">
                      Manage Students
                    </NavLink>
                  </li>

                  <li className="nav-item">
                    <NavLink to="/food" className="nav-link">
                      Manage Food
                    </NavLink>
                  </li>
                </>
              )}

              {/* USER PAGES */}
              {user?.role === "user" && (
                <>
                  <li className="nav-item">
                    <NavLink to="/" className="nav-link">
                      Home
                    </NavLink>
                  </li>

                  <li className="nav-item">
                    <NavLink to="/profile" className="nav-link">
                      Profile
                    </NavLink>
                  </li>
                </>
              )}

              {/* GUEST PAGES */}
              {!user && (
                <>
                  <li className="nav-item">
                    <NavLink to="/" className="nav-link">
                      Home
                    </NavLink>
                  </li>

                  <li className="nav-item">
                    <NavLink to="/login" className="nav-link">
                      Login
                    </NavLink>
                  </li>

                </>
              )}

              {/* LOGOUT */}
              {user && (
                <li className="nav-item">
                  <button
                    onClick={handleLogout}
                    className="btn btn-light text-danger fw-bold"
                  >
                    Logout
                  </button>
                </li>
              )}

            </ul>
          </div>
        </div>
      </nav>

    </>
  )
}

export default Navbar