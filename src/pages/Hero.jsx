// import React from 'react'
// import './styles/Hero.css'
// import banner from './img/coding2.jpg'
// import ceo from './img/ceo.jpg'
// import Slider from './Slider'

// const Hero = () => {
//   return (
//     <div>
      
//       <div className='header1'>
      
//         <Slider/>

//         <div className='director'>
          
//             <div className='photo' >
//               <img src={ceo} alt=""/>

//             </div>
          
//           <h1 className='ceo_name'>STEPHEN NWACHUKWU GODSON <br></br>Web Developer @GnetWeb Solutions</h1>
//         </div>
 
//       </div>

      
      
//     </div>


//   )
// }

// export default Hero
// ============================================

import React from 'react';
import './styles/Hero.css';
import ceo from './img/ceo.jpg';
import Slider from './Slider';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        
        {/* Left/Top: Director Profile Card */}
        <div className="director-card">
          <div className="photo-wrapper">
            <img src={ceo} alt="Stephen Nwachukwu Godson - Web Developer" />
            <div className="ceo-overlay">
              <h1 className="ceo-name">
                STEPHEN NWACHUKWU GODSON
                <span>Web Developer @GnetWeb Solutions</span>
              </h1>
            </div>
          </div>
        </div>

        {/* Right/Bottom: Image Slider */}
        <div className="slider-wrapper">
          <Slider />
        </div>

      </div>
    </section>
  );
};

export default Hero;
