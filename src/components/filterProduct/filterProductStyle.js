import styled from "styled-components";
import { FilterButton, FilterSection } from "../filterBar/filterBarStyle";

export const SectionFilterProduct = styled.div`
width  :90% ; 
margin:auto ;
margin-top: 120px;

 ` ;  
export const FilterCategire = styled.h2` 
font-size: 3rem; 
font-weight: bold; 
letter-spacing: 0.8px;  

color: gray;
margin: 10px auto; 
text-align :center ;

 ` ;  
export const FilterButtonn = styled(FilterButton)` 
width :${({$width})=>$width?"140px":"100px"} ;
letter-spacing: normal; 
opacity: ${({$opacity})=>($opacity?0.5:1)};
font-size: small; 
height: 45px;
 ` ;  
export const ButtonFilterSection = styled(FilterSection)` 
margin-top: 0; 
margin-bottom: 40px;
` 
export const GroupButton = styled.div` 
display: flex;
justify-content: space-between; 
padding: 0 20px;
` 
export const FilterColor = styled.div` 
position:  relative;
` ;  
export const CartFilter = styled.div`
  position: absolute;
  display: ${({ $show }) => ($show ? "flex" : "none")};
  top: 50px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  flex-direction: column; 
  z-index: 4444; 
  width: 130px; 
 
`; ;  
export const CardColor = styled.div` 
padding: 4px 10px;
font-size: 1rem; 
font-weight: 600;  
border-bottom: 1px solid gray;
letter-spacing: 0.7px; 
cursor: pointer; 
color: ${({$color})=>($color?$color:"black")};
&:hover{
    opacity: 0.7; 
    background-color: #eee;
}
` 
