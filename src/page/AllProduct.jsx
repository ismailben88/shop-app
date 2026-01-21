import React from 'react'
import FilterBar from '../components/filterBar/FilterBar'
import { useSelector } from 'react-redux'
import { ProductRow } from '../components/ProductSection/Productstyle'
import ProductCard from '../components/ProductCard/ProductCard'
import { SectionFilterProduct } from '../components/filterProduct/filterProductStyle'
import { Productselctore } from '../features/products/ProductsSelctore'

function AllProduct() { 
  const products = useSelector(Productselctore)  
  console.log(products)
  return (
    <>
      <FilterBar />
      <SectionFilterProduct>
        <ProductRow>
          {products.map((product, index) => {
            return <ProductCard key={index} product={product} />;
          })}
        </ProductRow>
      </SectionFilterProduct>
    </>
  );
}

export default AllProduct