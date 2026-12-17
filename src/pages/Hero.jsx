import React from 'react'
import './styles/Hero.css'
import banner from './img/coding2.jpg'
import ceo from './img/ceo.jpg'
import Slider from './Slider'

const Hero = () => {
  return (
    <div>
      
      <div className='header1'>
      
        <Slider/>

        <div className='director'>
          
            <div className='photo' >
              <img src={ceo} alt=""/>

            </div>
          
          <h1 className='ceo_name'>STEPHEN NWACHUKWU GODSON <br></br>Web Developer @GnetWeb Solutions</h1>
        </div>
 
      </div>

      
      
    </div>


  )
}

export default Hero
