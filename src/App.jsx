import React from 'react'
import Home from './page/Home'
import { Provider } from 'react-redux'
import { store } from './app/Store'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { GlobalStyles } from './GlobalStyle'
import NotFound from './page/NotFound'
import { Header } from './components/Header/Header'
import AllProduct from './page/AllProduct'
import { FilterPRoduct } from './components/filterProduct/filterPRoduct'
import ProductDetail from './components/productDetail/ProductDetail'
import Footer from './components/Footer'
function App() {
  return (
    <Provider store={store}> 
      <GlobalStyles/>
      <BrowserRouter>
   <Header/>
        <Routes>
          <Route index path='/' element={<Home />} /> 
          <Route path="/products" element={<AllProduct />} /> 
          <Route path='/filterProduct/:category' element={<FilterPRoduct />} /> 
          <Route path='/products/:id' element={<ProductDetail/>} />
          <Route path='*' element={<NotFound/>} />  
       </Routes>
        <Footer />
      </BrowserRouter>
    </Provider>
    
  )
}

export default App