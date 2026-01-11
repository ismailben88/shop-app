import styled, { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle` 
*{
    padding: 0;
    margin: 0; 
      font-family: 'Montserrat', sans-serif; 
      box-sizing: border-box; 
}
`; 
export const Section = styled.div`

`
export const Description = styled.p` 
color: ${({ $color }) => $color ? $color : "black"}; 
opacity: 0.7 ; 
letter-spacing: 0.7px; 
line-height: 1.7; 
text-align: center;
`; 
export const Row = styled.div` 
` 
export const button = styled.button` 
background: none;  
padding: 5px 10px ; 
border-radius: 7px;  
width: 120px; 
height: 35px; 
font-size: 1rem; 
letter-spacing: 0.4px;
font-weight: 600; 
 cursor: pointer;
 background-color: #eeee; 
 &:hover{
  opacity: 0.7;
 }
` ;
