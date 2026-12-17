import React from 'react';
import './styles/Navbar.css';
import icon from './img/gnetlogo.jpg';
import {Link} from 'react-router-dom';



const Navbar = () => {
// alert('WELCOME! CHAT WITH FRIENDS')

  return (
    <div>
      <nav className='navbar'>
        
        <div>

          <Link className='link' to="/">Home</Link>
          <Link className='link' to="/about">About Us</Link>
          <Link className='link' to="/project">Projects</Link>
          <Link className='link' to="/about">Certifications</Link>
          <Link className='link' to="/contact">Contact</Link>
            
        </div>

        
          <div class="talk">
                  <img src={icon} alt="" />
              <div class="talk-text">
                  <h1> GnetWeb </h1>
                  <p>SOLUTIONS</p>
                  <span class="talk2">Tech || Innovation || Creativity || Digital Solutions</span>
              </div>
          </div>
        




        {/* <div className='talk'>
        
            <h1>GnetWeb<p className='talk2'>SOLUTIONS </p>
              <img src={icon} alt="" />
            </h1> 
        
      
        </div> */}

      </nav>


            





    </div>
  )
}

export default Navbar
// ======================================================================================

{/* <nav class="navbar">
  <ul>
    <li><a href="#" class="link">Home</a></li>
    <li><a href="#" class="link">About</a></li>
    <li><a href="#" class="link">Contact</a></li>
  </ul>

  <div class="talk">
    <img src="your-image.jpg" alt="Logo" />
    <div class="talk-text">
      <h1>Heading</h1>
      <p>Subtext</p>
      <span class="talk2">Talk 2</span>
    </div>
  </div>
</nav> */}
