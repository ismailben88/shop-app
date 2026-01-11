import React, {useState } from 'react'
import { ButtonAdd, CardColumn, Color, IconFavorie, ProductColor, ProductDiscrption, ProductImg, Productinfo, ProductSize, Producttitle, Size } from './ProductCardStyle'
import { MdFavorite } from "react-icons/md";
import { MdFavoriteBorder } from "react-icons/md";
import { useDispatch } from 'react-redux';
import { addProduct } from '../../features/cart/cartSlice';
import { addFavorite, deleteToFavorite } from '../../features/Favorite/FavoriteSlice';
function ProductCard({product}) { 
  const [favorite, setFavorite] = useState(false); 

  const dispatch = useDispatch(); 
  return (
    <CardColumn>
      <IconFavorie onClick={() => { 
        const newValue = !favorite;
        setFavorite(newValue)
        console.log(newValue) 
    
      if (newValue) {
        dispatch(addFavorite({ favoriteProduct: product }));
      } else {
        dispatch(deleteToFavorite({ id: product.id }));
      }


      }}>
        {" "}
        {!favorite ? <MdFavoriteBorder /> : <MdFavorite />}
      </IconFavorie>
      <ProductImg src={product.img} />
      <Producttitle>{product.name}</Producttitle>
      <ProductDiscrption>{product.text}</ProductDiscrption>
      <Productinfo>
        <ProductSize>
          Size left:<Size>{product.size[0]}</Size>{" "}
        </ProductSize>
        <ProductColor>
          Color:
          <Color $color={product.color[0]} />
        </ProductColor>
      </Productinfo>
      <ButtonAdd
        onClick={() =>
          dispatch(
            addProduct({
              ProductInfo:product
            })
          )
        }
      >
        Add To Cart
      </ButtonAdd>
    </CardColumn>
  );
}

export default ProductCard