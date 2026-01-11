import  { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { MdOutlineAccountCircle } from "react-icons/md";
import { MdFavorite } from "react-icons/md";
import { IoSearchSharp } from "react-icons/io5";
import { AcountInfo, HeaderIcon, HeaderLogo, HeaderSection, InputSearch, Logo, NavBar, NavLink, SearchProduct } from "./HeaderStyle";
import { useSelector } from "react-redux";
import { CartSelctor } from "../../features/cart/CartSelctor";
import { FavoriteSelector } from "../../features/Favorite/FavoriteSelector";
export function Header() { 
  const [visibility, setvisibility] = useState(false) 
  const Cart = useSelector(CartSelctor)  
  const favorite = useSelector(FavoriteSelector); 
  console.log("eeeee" ,favorite)
 
  return (
    <HeaderSection>
      <HeaderLogo>
        <Logo to="/" >Shop Now </Logo>
      </HeaderLogo>
      <NavBar>
        <NavLink to="/">Home</NavLink>
        <NavLink to=".ptoduct">Products</NavLink>
        <NavLink>About US </NavLink>
        <NavLink>Contact</NavLink>
      </NavBar>
      <SearchProduct>
        <InputSearch
          className="search"
          type="text"
          $visibility={visibility}
          placeholder="searhc by categorie ..."
        />
      </SearchProduct>
      <AcountInfo>
        <HeaderIcon>
          <IoSearchSharp onClick={() => setvisibility(true)} />
        </HeaderIcon>

        <HeaderIcon data-cart={favorite.length != 0 ? favorite.length : ""}>
          <MdFavorite />
        </HeaderIcon>
        <HeaderIcon data-cart={Cart.length != 0 ? Cart.length : ""}>
          <FaShoppingCart data-cart={Cart.length} />
        </HeaderIcon>
        <HeaderIcon>
          <MdOutlineAccountCircle />
        </HeaderIcon>
      </AcountInfo>
    </HeaderSection>
  );
}

