import styled from "styled-components";
import { Section } from "../../GlobalStyle";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";


export const HeaderSection = styled(Section)` 
display: flex;  

justify-content: space-between; 
align-items: center; 
position: fixed;
top: 0; 
z-index: 10;
right :5% ;
height: 70px; 
width: 90%;
margin: auto; 
color: white;
background: none;
` ;  
export const HeaderContainer = styled.div` 
background-color: black; 
position: fixed; 
top: 0;
z-index: 2000; 
height: 70px;
background-color: black;
width: 100%;
`;
export const HeaderLogo = styled.div`
` ;   
export const Logo = styled(Link)`  
color: white; 
font-size: 2rem;
font-weight: 600;
letter-spacing: 1px;
text-decoration: none;
`;  
export const NavBar = styled.div` 
display :flex; 
align-items: center; 
gap: 30px;
` ; 
export const NavLink = styled(Link)` 
text-decoration: none;
font-size: 1.2rem; 
font-weight: 600; 
letter-spacing: 0.8px; 
cursor: pointer; 
transition: all 0.6s ease-in; 
color: white;

&:hover{
    color: blue;
    opacity: 0.7;
}
` ;   
export const AboutLink = styled(HashLink)` 
text-decoration: none;
font-size: 1.2rem; 
font-weight: 600; 
letter-spacing: 0.8px; 
cursor: pointer; 
transition: all 0.6s ease-in; 
color: white;

&:hover{
    color: blue;
    opacity: 0.7;
}
`;

export const AcountInfo = styled.div` 
display: flex;
align-items: center;
gap: 20px;
` 
export const HeaderIcon = styled.div`
  font-size: 1.5rem;
  cursor: pointer; 
  position: relative;
  transition: all 0.6s ease-in; 
  &::before{
    content: attr(data-cart); 
    color :red ;
    position: absolute; 
    top: -10px; 
    font-size :1.4rem ; 
    display: flex;
    justify-content: center;
    align-items: center;
font-weight: bold;
    border-radius: 50%; 
    
   
    right: 0;
  }

  &:hover {
    color: blue;
    opacity: 0.7;
  }
`;  
