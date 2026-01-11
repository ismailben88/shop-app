import styled from "styled-components";
import { Description, Section } from "../../GlobalStyle";
import Slider from "react-slick";

export const HeroSection = styled(Slider)`
  position: relative;
  overflow-x: hidden;
  top: -70px; 
  right: 0;
  z-index: -1;
  width: 100%;
`; ;  
export const HeroCard = styled.div` 
background-image:url(${(({ $image }) => $image ? $image : "")}); 
overflow-y: hidden; 
display: flex; 
justify-content: center;
flex-direction: column;
align-items: center;
overflow-x: hidden;
height:850px;
position: relative;
` ;  
export const ImgSlider = styled.img`
width: 100%;
object-fit: cover; 
overflow: hidden;

` 
export const HeroDescription = styled(Description)` 
position: absolute; 
z-index: 2;  
top: 20%;  
width: 100%;
color: white;
font-size: 2rem; 
text-align: center;  

font-weight: 600;
`