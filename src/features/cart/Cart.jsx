import React, { forwardRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { CartSelctor } from './CartSelctor' 
import { FaTimes } from "react-icons/fa";
import { CartColumn, CartImg, CartProductName, CartRow, CartSection, Quentity } from './CartStyle'
import { FavoriteProduct, FavoriteTitle } from '../Favorite/FavoriteStyle' 
import { RxPlusCircled } from "react-icons/rx";
import { RxMinusCircled } from "react-icons/rx";
import "../../style/cart.css"
import { deleteProduct, dincQuantity, incQuantity, resetCart } from './cartSlice';

  
    const Cart = forwardRef(({$visibility}, ref) => {
        const cart = useSelector(CartSelctor); 
        const dispatch = useDispatch(); 
    return (
      <CartSection $visibility={$visibility} ref={ref}>
        <FavoriteTitle>Cart Products</FavoriteTitle>
        {cart.length > 0 ? (
          <>
            {cart.map((product) => {
              return (
                <CartRow key={product.id}>
                  <div
                    className="anuler"
                    onClick={() =>
                      dispatch(
                        deleteProduct({
                          id: product.id,
                        })
                      )
                    }
                  >
                    <FaTimes />
                  </div>
                  <CartColumn>
                    <CartImg src={product.img} />
                  </CartColumn>
                  <CartColumn>
                    <CartProductName>{product.name}</CartProductName>
                    <div className="colo-size">  
                      {product.size &&
                        <div className="size">
                          <span>Size : </span> {product.size}
                        </div>}
                      <div className="color">
                        Color : <FavoriteProduct $color={product.color} />
                      </div>
                    </div>
                    <Quentity>
                      <RxPlusCircled
                        onClick={() =>
                          dispatch(
                            incQuantity({
                              id: product.id,
                            })
                          )
                        }
                        className="icon-quentity"
                      />
                      <span> {product.quantity}</span>
                      <RxMinusCircled
                        onClick={() =>
                          dispatch(
                            dincQuantity({
                              id: product.id,
                            })
                          )
                        }
                        className="icon-quentity"
                      />
                    </Quentity>
                    <div className="prix">
                      ${product.price * product.quantity}
                          </div> 
                          <button className='buy'>Buy Now </button>
                  </CartColumn>
                </CartRow>
              );
            })}
                    <button className='reset'  
                        onClick={()=>dispatch(resetCart())}
                    > Reset Cart</button>
          </>
        ) : (
          <p style={{ textAlign: "center", padding: "20px", color: "#555" }}>
            ❤️ You haven' added any products to your carts yet.
          </p>
        )}
      </CartSection>
    );
})

export default Cart