import React from 'react'

import { storeData } from '../../assets/data/dummyData';
import ProductCard from '../ProductCard/ProductCard';
import { ProductRow, ProductsSection, ProductSummer } from './Productstyle';

function Products() {
    return (
      <ProductsSection>
        <ProductSummer>SUMMER T-Shirt SALE 30%</ProductSummer> 
        <ProductRow>
          { 
          storeData.slice(0, 6).map((product, index) => { 
            return(
              <ProductCard
              key={index} 
                product={product} 
                solde={true} 
              /> 
            )
          })
        }
        </ProductRow>
          
         
      </ProductsSection>
    );
}

export default Products