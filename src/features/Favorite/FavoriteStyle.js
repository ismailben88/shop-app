import styled from "styled-components";
import { button } from "../../GlobalStyle";

export const SectionFavorite = styled.div`
  display: flex;
  flex-direction: column; 
  max-height: 500px;
 overflow-y: auto;
 overflow-x: hidden;
  position: fixed;
  left: 70%;
  transform: translateX(-50%) 
     ${({ $visibility }) =>
      $visibility ? "translateY(0)" : "translateY(-10px)"};

  top: 70px;
  z-index: 200;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  padding: 16px;
  width: 450px;

  opacity: ${({ $visibility }) => ($visibility ? 1 : 0)};
  pointer-events: ${({ $visibility }) => ($visibility ? "auto" : "none")};

  transition: opacity 0.6s ease, transform 0.6s ease;
`;

export const FavoriteRow = styled.div` 
display: flex;
flex-direction: column;
` ;  
export const FavoriteTitle = styled.h2`
font-size: 2rem;
text-align: center;
` ;   
export const FavoriteName = styled.h4` 
font-size: 1.5rem; 
letter-spacing: 0.7px;
` ;
export const FavoriteColumn = styled.div`  
border-bottom: #000 1px solid;   

position: relative;
display: grid; 
grid-template-columns: repeat(2,1fr); 
/* grid-gap: 2rem; */
padding: 30px 0 10px;

`; 
export const FavoriteImg = styled.img` 
width:150px;
height: 150px;
object-fit: contain;
` ;  
export const FavoriteColor = styled.div` 
display: flex;
`; 
export const FavoriteProduct = styled.span` 
background-color: ${({$color})=>($color?$color:"black")};
`
export const FavoriteInfo = styled.div` 
display: flex;
flex-direction: column;
align-items: center;
`; 
export const FavoriteButton = styled(button)`
`;

