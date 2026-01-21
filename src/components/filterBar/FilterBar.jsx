 import React from "react";

import { FilterButton, FilterSection } from "./filterBarStyle";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { filterProduct } from "../../features/products/productsSlice";

function FilterBar() { 
  const dispatch = useDispatch(); 
  const buttons = [
    "Hoodies",
    "Dresses",
    "Suits",
    "Shoes",
    "T-Shirts",
    "Jeans",
    "Jackets",
    "Bags",
  ];

  return (
    <FilterSection>
      {buttons.map((b, index) => {
        return (
          <Link key={index} to={`/filterproduct/${b}`}>
            <FilterButton  
              
            >{b}</FilterButton>
          </Link>
        );
      })}
 
    </FilterSection>
  );
}

export default FilterBar;
