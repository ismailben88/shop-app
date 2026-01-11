import styled from "styled-components";
import { button, Description } from "../../GlobalStyle";


export const CardColumn = styled.div`
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08); 
  border-radius: 16px;  
  display: flex; 
  flex-direction: column; 
  align-items: center;
  position: relative;
height: auto;
`; ;  
export const ProductImg = styled.img`
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08); 
  border-radius: 12px;

  width: 100%; 
  height: 65%;
`;
export const Producttitle = styled.h2` 
text-align: center; 
margin: 20px 0;
` ; 
export const ProductDiscrption = styled(Description)` 
`;  
export const Productinfo = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  font-size: 1.1rem;
  font-weight: 600;
`;  
export const ProductColor = styled.div`
  display: flex;
  gap: 0.4rem;
`; ; 
export const Color = styled.div` 
background-color: ${({ $color }) => $color ? $color : "black"}; 
width: 20px;
height: 20px; 

border-radius: 50%;
` ;
export const ProductSize = styled.div` 
display: flex; 
gap: 0.4rem;
` ; 
export const Size = styled.div`  
opacity: 0.7;
`
export const ButtonAdd = styled(button)`  
margin-top: 20px;
` 
export const IconFavorie = styled.div` 
position: absolute; 
font-size: 2rem; 
color: red;
right: 30px;
cursor: pointer;
top: 30px;
` ;