import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css'

const Navbar = ({ links }) => {
    const [isNavOpen, setIsNavOpen] = useState(false);

    const toggleNav = () => {
        setIsNavOpen(prevState => !prevState);
    }

    const handleNavLinkClick = () => {
        setIsNavOpen(false);
    }

    return (
        <nav className='Navbar'>
            <div className="container-moabial">
                <div className="logo">
                    <img src="/assets/images/logo.svg" alt="logo" className='logo-svg' />
                    <img src="/assets/images/logo-font.svg" alt="logo" className='logo-font' />
                </div>
                <button className="nav-button" onClick={toggleNav}>
                    <img src="/assets/images/bars.svg" alt="navbar button" />
                </button>
            </div>

            <ul className={`navLinks ${isNavOpen ? 'open' : ''}`}>
                {links.map((link, index) => (
                    <li key={link.url || index} className='nav-item'>
                        <NavLink to={link.url} className={`nav-link ${isNavOpen ? "active" : ""}`} onClick={handleNavLinkClick}>
                            {link.name}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default Navbar