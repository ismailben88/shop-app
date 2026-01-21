import React, { forwardRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FavoriteSelector } from './FavoriteSelector'
import { FavoriteButton, FavoriteColumn, FavoriteImg, FavoriteInfo, FavoriteName, FavoriteProduct, FavoriteRow, FavoriteTitle, SectionFavorite } from './FavoriteStyle';
import "../../style/Favorite.css"; 
import "../../style/cart.css" 
import { FaTimes } from "react-icons/fa";
import { addProduct } from '../cart/cartSlice';
import { deleteToFavorite, resetFavorite } from './FavoriteSlice';
const Favorite = forwardRef(({$visibility}, ref) => {
  const favorite = useSelector(FavoriteSelector); 
  const dispatch = useDispatch(); 

    return (
      <SectionFavorite $visibility={$visibility} ref={ref}>
        <FavoriteTitle>Favorite Products</FavoriteTitle>
        {favorite.length > 0 ? (
          <>
            <FavoriteRow>
              {favorite.map((product) => {
                return (
                  <FavoriteColumn key={product.id}>
                    <div
                      className="anuler"
                      onClick={() =>
                        dispatch(
                          deleteToFavorite({
                            id: product.id,
                          }),
                        )
                      }
                    >
                      <FaTimes />
                    </div>
                    <FavoriteImg src={product.img} />
                    <FavoriteInfo>
                      <FavoriteName>{product.name}</FavoriteName>
                      <div className="colo-size">
                        {product.size && <div className="size">
                          <span>Size : </span> {product.size}
                        </div>}
                        <div className="color">
                          Color : <FavoriteProduct $color={product.color} />
                        </div>
                      </div>
                      <dib className="prix">${product.price}</dib>
                      <FavoriteButton
                        onClick={() =>
                          dispatch(
                            addProduct({
                              ProductInfo: {
                                ...product,
                                quantity: 1,
                              },
                            }),
                          )
                        }
                      >
                        Add To Cart
                      </FavoriteButton>
                    </FavoriteInfo>
                  </FavoriteColumn>
                );
              })}
            </FavoriteRow>
            <button className="reset" 
              onClick={()=>dispatch(resetFavorite())}
            >reset Cart</button>
          </>
        ) : (
          <p style={{ textAlign: "center", padding: "20px", color: "#555" }}>
            ❤️ You haven' added any products to your favorites yet.
          </p>
        )}
      </SectionFavorite>
    );
})

export default Favorite