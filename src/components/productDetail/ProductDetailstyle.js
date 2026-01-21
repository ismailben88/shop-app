import styled from "styled-components";
import { CartProductName } from "../../features/cart/CartStyle";
import { ButtonAdd } from "../ProductCard/ProductCardStyle";

export const SectionDetailProduct = styled.div`
  width: 60%;
padding: 0 0 20px;
  margin: auto;
  margin-top: 120px;
`;  
export const Row = styled.div`
  display: grid;
  padding: 20px;
  border-radius: 20px;
 
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  grid-template-columns: repeat(2, 1fr);
`; ; 
export const Columns = styled.div`
  position: relative;
`; ;  
export const ProductImg = styled.img` 

height: 400px; 
object-fit: contain;
` ;   
export const ProductName = styled(CartProductName)`
font-size: 2rem; 
text-align: center;
` ;   
export const Select = styled.select`
  border-radius: 7px;
  width: 150px;
  color: ${({ $color }) => ($color ? $color : "black")};
  display: flex;
  font-size: 1rem;
  font-weight: 600;
  height: 30px;
`;  ;  
export const OptionSize = styled.option`
` ;  
export const OptionColor = styled.option` 
border-bottom: 2px solid gray; 
color:${({ $color }) => $color ? $color : "black"};
font-weight: 600;
` ;

export const Available = styled.div`  
margin-top: 20px; 
gap: 10px;
align-items: center; 
font-size: 1.1rem; 
font-weight: 600;
 display:  flex;
` 
export const Disponible = styled.div` 
width: 170px;
`  
export const PriceProduit = styled.div`  
margin-top: 20px;
color: red; 
font-weight: 600; 
font-size: 1.5rem; 
text-align: center;
` ;  
export const ButtonPoduit = styled(ButtonAdd)` 
text-align: center; 
display: block; 
margin: 30px auto;
` ;  
export const IconFavorie = styled.div`
  position: absolute;
  z-index: 3000;
  font-size: 2rem;
  color: red;
  right: 50px;
  cursor: pointer;
  top: 10px;
`;

