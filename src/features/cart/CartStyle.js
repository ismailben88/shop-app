import styled from "styled-components";

export const CartSection = styled.div`
  display: flex;
  flex-direction: column;

  position: fixed;
  left: 70%;
  max-height: 400px;
  overflow-y: auto;
  overflow-x: hidden;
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
`; ; 
export const CartRow = styled.div`
  border-bottom: #000 1px solid;

  position: relative;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  /* grid-gap: 2rem; */
  padding: 30px 0 10px;
`; ; 
export const CartColumn = styled.div`
` ; 
export const CartPrice = styled.div`
` ; 
export const CartImg = styled.img` 
width: 150px; 
height: 150px; 
object-fit: contain;
` ;  
export const CartProductName = styled.h3`
` ;  
export const Quentity = styled.div` 
margin: 10px 0;
background-color: black;
color: white; 
width: fit-content;
height: 30px;
display: flex ; 
align-items: center;
justify-content: center;
border-radius: 12px; 
font-size: 1.1rem;
padding: 5px ;
font-weight: 600;
`
    ; 