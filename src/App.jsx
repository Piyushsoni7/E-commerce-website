import React from 'react'
import Home from './Pages/Home/Home'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Nav from './Component/Nav/Nav'
import Shop from './Pages/shop/shop'
import Cart from './Pages/Cart/Cart.jsx'
import Footer from './Component/footer/footer'
import Contact from './Pages/Contact/Contact.jsx'
function App() {
  return (
    <>
    <BrowserRouter>
      <Nav/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/shop' element={<Shop/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
      <Footer/>
    </BrowserRouter> 
    </>
  )
}

export default App
