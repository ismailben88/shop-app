import React from 'react'
import { ButtonAdd, CardColumn, Color,  ProductColor, ProductDiscrption, ProductImg, Productinfo, ProductSize, Producttitle, Size } from './ProductCardStyle'
import {  useSelector } from 'react-redux';
import { FavoriteSelector } from '../../features/Favorite/FavoriteSelector';
import { Link, useNavigate } from 'react-router-dom';
function ProductCard({product}) { 
     
  const Favorite = useSelector(FavoriteSelector) 
  const navigate = useNavigate()

  return (
    <CardColumn onClick={() => navigate(`/products/${product.id}`)}>
  
      <ProductImg src={product.img} />
      <Producttitle>{product.name}</Producttitle>
      <ProductDiscrption>{product.text}</ProductDiscrption>
      <Productinfo>
        <ProductSize>

            {product.price } $
        
        </ProductSize>
        <ProductColor>
          Color :
            {product.color.map((c, i) => <Color key={i} $color={c} />)}
        
        </ProductColor>
      </Productinfo>
     
    </CardColumn>
  );
}

export default ProductCard