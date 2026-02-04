import React from 'react'
import '../../style/Navbar.css'
import { NavLink } from 'react-router-dom'

const Navabar = () => {
    return (
        <>

            <header className="user-navbar">
                <div className="user-navbar__logo">Jan Sewa Portal</div>
                <nav className="user-navbar__menu">
                    <><NavLink className="user-navbar__link" to="/">Home</NavLink></>
                    <><NavLink className="user-navbar__link" to="/register">Register Complaint</NavLink></>
                    <><NavLink className="user-navbar__link" to="/my-complaints">My Complaints</NavLink></>
                    <><NavLink className="user-navbar__link" to="/schemes">View Schemes</NavLink></>
                    <><NavLink className="user-navbar__link" to="/track">Track Complaint</NavLink></>

                </nav>
                <li className="user-navbar__link">Logout</li>
            </header>

        </>
    )
}

export default Navabar
