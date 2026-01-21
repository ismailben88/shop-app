import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { Productselctore } from "../../features/products/ProductsSelctore";
import {
  Available,
  ButtonPoduit,
  Columns,
  Disponible,
  IconFavorie,
  OptionColor,
  OptionSize,
  PriceProduit,
  ProductImg,
  ProductName,
  Row,
  SectionDetailProduct,
  Select,
} from "./ProductDetailstyle";
import { CartProductName } from "../../features/cart/CartStyle";
import { ProductDiscrption } from "../ProductCard/ProductCardStyle";
import { addProduct } from "../../features/cart/cartSlice";
import {
  addFavorite,
  deleteToFavorite,
} from "../../features/Favorite/FavoriteSlice";
import { FavoriteSelector } from "../../features/Favorite/FavoriteSelector";
import { MdFavorite, MdFavoriteBorder } from "react-icons/md";
function ProductDetail() {
  const { id } = useParams();
  const products = useSelector(Productselctore); 
   const Favorite = useSelector(FavoriteSelector) 
    const dispatch = useDispatch();
    
  // console.log(products)
  const product = products.find((p) => p.id == Number(id));
    const [color, setcolor] = useState(""); 
    const [size, setSize] = useState(""); 
  return (
    <SectionDetailProduct>
      <Row>
        <Columns> 
              <IconFavorie
                  onClick={() => {
                    if (!Favorite.find((pru) => pru.id === product.id)) {
                      dispatch(
                        addFavorite({
                          favoriteProduct: {
                            ...product,
                            size: size?size:"",
                            color:!color? product.color[0]:color,
                          },
                        }),
                      );
                    } else {
                      dispatch(deleteToFavorite({ id: product.id }));
                    }
                  }}
                >
                  {" "}
                  {!Favorite.find((pru) => pru.id == product.id) ? (
                    <MdFavoriteBorder />
                  ) : (
                    <MdFavorite />
                  )}
                </IconFavorie>
          <ProductImg src={product.img} />
        </Columns>
        <Columns>
          <ProductName>{product.name}</ProductName>
          <ProductDiscrption>{product.text}</ProductDiscrption>
            {product.size &&
          <Available>
            <Disponible>Available colors :</Disponible> 
              <Select value={size} onChange={(e) => setSize(e.target.value)}>
                <OptionSize value="">--Select Size </OptionSize>
                {product.size.map((s, i) => {
                  return (
                    <OptionSize key={i} value={s}>
                      {s}
                    </OptionSize>
                  );
                })}
              </Select> 
          </Available>
              }
          <Available>
            <Disponible>Available sizes :</Disponible>
            <Select
              value={color}
              $color={color}
              onChange={(e) => setcolor(e.target.value)}
            >
              <OptionSize value="">--Select Color </OptionSize>
              {product.color.map((c, i) => {
                return (
                  <OptionColor $color={c} key={i} value={c}>
                    {c}
                  </OptionColor>
                );
              })}
            </Select>
          </Available>
          <PriceProduit>{product.price} $</PriceProduit>
          <ButtonPoduit
            onClick={() => { 
              
                dispatch(
                  addProduct({
                    ProductInfo: {
                      ...product,
                      quantity: 1,
                      size: size,
                      color: color,
                    },
                  }),
                )
              }
            }
            
          >
            Add To Cart{" "}
          </ButtonPoduit>
        </Columns>
      </Row>
    </SectionDetailProduct>
  );
}

export default ProductDetail;
