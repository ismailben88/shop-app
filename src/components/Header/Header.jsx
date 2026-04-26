import  { useEffect, useRef, useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { MdOutlineAccountCircle } from "react-icons/md";
import { MdFavorite } from "react-icons/md";

import { AboutLink, AcountInfo, HeaderContainer, HeaderIcon, HeaderLogo, HeaderSection,  Logo, NavBar, NavLink,  } from "./HeaderStyle";
import { useDispatch, useSelector } from "react-redux";
import { CartSelctor } from "../../features/cart/CartSelctor"; 

import { FavoriteSelector } from "../../features/Favorite/FavoriteSelector";
import Favorite from "../../features/Favorite/Favorite";
import Cart from "../../features/cart/Cart";
import {  resetProduct } from "../../features/products/productsSlice";
import { HashLink } from "react-router-hash-link";
export function Header() { 

  const dispatch = useDispatch()
  const [visibilityFa, setVisibiliyFa] = useState(false);  
  const [visibilityCart  , setVisibilityCart]=useState(false)
  const favoriteRef = useRef(null); 
  const cartRef = useRef(null); 
  console.log(visibilityFa)
  const cart = useSelector(CartSelctor)  
  const favorite = useSelector(FavoriteSelector); 
  useEffect(
    () => { 
      const handleOutside = (event) => {
        if (favoriteRef.current && 
         cartRef.current &&  
          !favoriteRef.current.contains(event.target) &&  
          ! cartRef.current.contains(event.target)
        ) {
          setVisibiliyFa(false)
          setVisibilityCart(false)
        }
      } 
      document.addEventListener("mousedown", handleOutside); 
      return () => {
        document.removeEventListener("mousedown",handleOutside)
      }
      
     },[])
 
  return (
    <>
      <HeaderContainer>
        <HeaderSection>
          <HeaderLogo>
            <Logo to="/">Shop Now </Logo>
          </HeaderLogo>
          <NavBar>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/products" onClick={() => dispatch(resetProduct())}>
              Products
            </NavLink>
            <AboutLink to="/#footer" smooth>
              About US
            </AboutLink>
            <AboutLink smooth to="/#footer">
              Contact
            </AboutLink>
          </NavBar>

          <AcountInfo>
            <HeaderIcon
              onClick={() => setVisibiliyFa(!visibilityFa)}
              data-cart={favorite.length != 0 ? favorite.length : ""}
            >
              <MdFavorite />
            </HeaderIcon>
            <HeaderIcon
              onClick={() => setVisibilityCart(!visibilityCart)}
              data-cart={cart.length != 0 ? cart.length : ""}
            >
              <FaShoppingCart />
            </HeaderIcon>
            <HeaderIcon>
              <MdOutlineAccountCircle />
            </HeaderIcon>
          </AcountInfo>
        </HeaderSection>
      </HeaderContainer>
      <Favorite ref={favoriteRef} $visibility={visibilityFa} />
      <Cart ref={cartRef} $visibility={visibilityCart} />
    </>
  );
}

