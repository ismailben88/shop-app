import { Link } from "react-router-dom";
import styled from "styled-components";

export const FilterSection = styled.div` 
display: flex;  
justify-content: center; 
justify-content: center; 
gap: 20px;
margin-top: 100px;


` ;   
export const FilterButton = styled.button` 
width: 100px; 
height :40px ; 
background: none;
color: black; 
border: solid 1px ;
font-size: 1rem;
font-weight: 600;  
border-radius: 8px;
letter-spacing: 0.5px;
cursor: pointer; 

&:hover{
    opacity: 0.7; 
    background-color: #eee;
    padding: 5px;
}

`;