import React, { useState } from 'react'

function Header () {
  const [isNavbarExpanded, setIsNavbarExpanded] = useState(false);

  const toggleNavbarVisibility = () => {
    setIsNavbarExpanded(!isNavbarExpanded);
  };

  return (
    <header id="navbar">
      <nav className="navbar-container container">
        <a href="/" className="home-link">
          <div className="navbar-logo"></div>
          Website Name
        </a>
        <button type="button" id="navbar-toggle" aria-controls="navbar-menu" aria-label="Toggle menu" aria-expanded={isNavbarExpanded} onClick={toggleNavbarVisibility}>
          <span className="icon-bar"></span>
          <span className="icon-bar"></span>
          <span className="icon-bar"></span>
        </button>
        <div id="navbar-menu" className="navbar-menu" aria-labelledby="navbar-toggle" style={{display: isNavbarExpanded ? 'block' : 'none'}}>
          <ul className="navbar-links">
            <li className="navbar-item"><a className="navbar-link" href="/about">About</a></li>
            <li className="navbar-item"><a className="navbar-link" href="/blog">Blog</a></li>
            <li className="navbar-item"><a className="navbar-link" href="/careers">Careers</a></li>
            <li className="navbar-item"><a className="navbar-link" href="/contact">Contact</a></li>
          </ul>
        </div>
      </nav>
      <hr></hr>
    </header>
  )
}

export default Header