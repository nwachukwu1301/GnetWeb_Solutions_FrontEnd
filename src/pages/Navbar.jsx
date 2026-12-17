// import React from 'react';
// import './styles/Navbar.css';
// import icon from './img/gnetlogo.jpg';
// import {Link} from 'react-router-dom';



// const Navbar = () => {
// // alert('WELCOME! CHAT WITH FRIENDS')

//   return (
//     <div>
//       <nav className='navbar'>
        
//         <div>

//           <Link className='link' to="/">Home</Link>
//           <Link className='link' to="/about">About Us</Link>
//           <Link className='link' to="/project">Projects</Link>
//           <Link className='link' to="/about">Certifications</Link>
//           <Link className='link' to="/contact">Contact</Link>
            
//         </div>

        
//           <div class="talk">
//                   <img src={icon} alt="" />
//               <div class="talk-text">
//                   <h1> GnetWeb </h1>
//                   <p>SOLUTIONS</p>
//                   <span class="talk2">Tech || Innovation || Creativity || Digital Solutions</span>
//               </div>
//           </div>
        




//         {/* <div className='talk'>
        
//             <h1>GnetWeb<p className='talk2'>SOLUTIONS </p>
//               <img src={icon} alt="" />
//             </h1> 
        
      
//         </div> */}

//       </nav>


            





//     </div>
//   )
// }

// export default Navbar
// // ======================================================================================

// {/* <nav class="navbar">
//   <ul>
//     <li><a href="#" class="link">Home</a></li>
//     <li><a href="#" class="link">About</a></li>
//     <li><a href="#" class="link">Contact</a></li>
//   </ul>

//   <div class="talk">
//     <img src="your-image.jpg" alt="Logo" />
//     <div class="talk-text">
//       <h1>Heading</h1>
//       <p>Subtext</p>
//       <span class="talk2">Talk 2</span>
//     </div>
//   </div>
// </nav> */}



import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import './styles/Navbar.css';
import icon from './img/gnetlogo.jpg';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar-wrapper">
      <nav className="navbar" aria-label="Main navigation">
        {/* Brand / Logo Card */}
        <Link to="/" className="talk" onClick={closeMenu}>
          <img src={icon} alt="GnetWeb Solutions Logo" className="brand-logo" />
          <div className="talk-text">
            <div className="brand-title-row">
              <h1>GnetWeb</h1>
              <span className="brand-sub">SOLUTIONS</span>
            </div>
            <span className="talk2">
              Tech || Innovation || Creativity || Digital Solutions
            </span>
          </div>
        </Link>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          className={`menu-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="primary-nav-links"
          aria-label="Toggle navigation menu"
        >
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>

        {/* Navigation Links */}
        <ul
          id="primary-nav-links"
          className={`nav-links ${menuOpen ? 'active' : ''}`}
        >
          <li>
            <NavLink className="link" to="/" end onClick={closeMenu}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink className="link" to="/about" onClick={closeMenu}>
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink className="link" to="/project" onClick={closeMenu}>
              Projects
            </NavLink>
          </li>
          <li>
            <NavLink className="link" to="/certifications" onClick={closeMenu}>
              Certifications
            </NavLink>
          </li>
          <li>
            <NavLink className="link" to="/contact" onClick={closeMenu}>
              Contact
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
