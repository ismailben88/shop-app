import React from 'react'
import { HeroCard, HeroDescription, HeroSection, ImgSlider } from './HeroStyle'
import { settings, sliderData } from '../../assets/data/dummyData'

function Hero() {
  return (
      <HeroSection {...settings}> 
          { 
              sliderData.map((sliderData) => {
                  return (
                  <HeroCard key={sliderData.id} > 
                          <ImgSlider src={sliderData.img} alt="" /> 
                          <HeroDescription>
                              {sliderData.text}
                          </HeroDescription>
                      </HeroCard> 
                  )
              })
              
          }
          
         </HeroSection>
  )
}

export default Hero