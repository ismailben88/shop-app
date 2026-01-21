import React, { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { useParams } from 'react-router-dom';

import { ButtonFilterSection, CardColor, CartFilter, FilterButtonn, FilterCategire, FilterColor, GroupButton, SectionFilterProduct } from './filterProductStyle';
import { ProductRow } from '../ProductSection/Productstyle';
import ProductCard from '../ProductCard/ProductCard';
import { Productselctore } from '../../features/products/ProductsSelctore';
import { filterbyColor, filterByGender, filterBySize, filterProduct, sortByPrice } from '../../features/products/productsSlice';
import { Error } from '../Error/Error';

export function FilterPRoduct() {  
  const genderButtons = ["male", "female"];    
  const refColor = useRef(); 
  const refSize = useRef(); 
  const [showColor, setShowColor] = useState(false); 
  const [showSize, setShowSize] = useState(false); 
  
    const colorButtons = [
      "red",
      "green",
      "purple",
      "yellow",
      "orange",
      "blue",
      "black",
      "brown",
    ];
    const sizeButtons = ["S", "M", "L", "XL"];
    const { category } = useParams()  
    const dispatch =useDispatch() 
    useEffect(() => {
        dispatch(filterProduct({
          filter:category  
        }))
    }, [category, dispatch]) 
  useEffect(() => {
    const handleOutside = (event) => {
      if (
        refColor.current &&
        refSize.current &&
        !refColor.current.contains(event.target) &&
        !refSize.current.contains(event.target)
      ) {
        setShowColor(false);
        setShowSize(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
    };
  }, []);
 

    const Products = useSelector(Productselctore)
console.log(Products)
    
  return (
    <SectionFilterProduct>
      <FilterCategire>{category}</FilterCategire>
      <GroupButton>
        <ButtonFilterSection>
          {genderButtons.map((p, i) => (
            <FilterButtonn
              onClick={() =>
                dispatch(
                  filterByGender({
                    gender: p,
                  }),
                )
              }
              key={i}
            >
              {p.toUpperCase()}
            </FilterButtonn>
          ))}
          <FilterButtonn onClick={() => dispatch(sortByPrice())} $width={true}>
            HIGH PRICE
          </FilterButtonn>
          <FilterColor>
            <FilterButtonn
              $width={true}
              onClick={() => setShowColor(!showColor)}
            >
              SELECT A COLOR
            </FilterButtonn>
            <CartFilter ref={refColor} $show={showColor}>
              {colorButtons.map((c, i) => {
                return (
                  <CardColor
                    onClick={() => {
                      dispatch(
                        filterbyColor({
                          color: c,
                        }),
                      );
                      setShowColor(false);
                    }}
                    $color={c}
                    key={i}
                  >
                    {c}
                  </CardColor>
                );
              })}
            </CartFilter>
          </FilterColor>
          <FilterColor>
            <FilterButtonn
              disabled={category === "Shoes" || category === "Bags"}
              $opacity={
                category === "Shoes" || category === "Bags" ? true : false
              }
              onClick={() => setShowSize(!showSize)}
              $width={true}
            >
              SELECT A SIZE
            </FilterButtonn>
            <CartFilter $show={showSize} ref={refSize}>
              {sizeButtons.map((c, i) => {
                return (
                  <CardColor
                    onClick={() => {
                      dispatch(
                        filterBySize({
                          size: c,
                        }),
                      );
                      setShowSize(false);
                    }}
                    key={i}
                  >
                    {c}
                  </CardColor>
                );
              })}
            </CartFilter>
          </FilterColor>
        </ButtonFilterSection>
        <FilterButtonn
          onClick={() =>
            dispatch(
              filterProduct({
                filter: category,
              }),
            )
          }
          $width={true}
        >
          CLEARE FILTER
        </FilterButtonn>
      </GroupButton>
      {Products.length > 0 ? (
        <ProductRow>
          {Products.map((product, index) => {
            return <ProductCard key={index} product={product} />;
          })}
        </ProductRow>
      ) : (
        <Error />
      )}
    </SectionFilterProduct>
  );
}
