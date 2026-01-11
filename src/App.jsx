import React from 'react'
import Home from './page/Home'
import { Provider } from 'react-redux'
import { store } from './app/Store'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { GlobalStyles } from './GlobalStyle'
import NotFound from './page/NotFound'
import { Header } from './components/Header/Header'
import AllProduct from './page/AllProduct'
function App() {
  return (
    <Provider store={store}> 
      <GlobalStyles/>
      <BrowserRouter>
   <Header/>
        <Routes>
          <Route index path='/' element={<Home />} /> 
          <Route path="/products/" element={<AllProduct />} /> 
       
          <Route path='*' element={<NotFound/>} />  
       </Routes>
        
      </BrowserRouter>
    </Provider>
    
  )
}

export default App