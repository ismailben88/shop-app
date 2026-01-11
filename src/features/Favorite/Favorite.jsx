import React from 'react'
import { useSelector } from 'react-redux'
import { FavoriteSelector } from './FavoriteSelector'
import { FavoriteColumn, FavoriteImg, FavoriteRow, FavoriteTitle, SectionFavorite } from './FavoriteStyle';

function Favorite() { 
    const favorite = useSelector(FavoriteSelector); 
    return ( 
        <SectionFavorite>   
            <FavoriteTitle>Favorite Products</FavoriteTitle>
            <FavoriteRow>
            {favorite.map(product => {
                return ( 
                    <FavoriteColumn key={product.id}>
                        <FavoriteImg src={product.img} />  
                        
                        
        </FavoriteColumn>
                    
                )
            })}
            </FavoriteRow>
    </SectionFavorite>
  )
}

export default Favorite