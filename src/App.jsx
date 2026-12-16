import React from 'react'
import Navbar from './Components/Navbar'
import Home from './Components/Home/Home'
import Footer from './Components/Footer'
import { BrowserRouter, Route, Routes } from 'react-router'
import About from './Components/About/About'
import Products from './Components/Products/Product'

const App = () => {
  return (
   <BrowserRouter>
      <Navbar/>
   <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/about' element={<About/>}/>
    <Route path='/products' element={<Products/>}/>
     
   </Routes>
      <Footer/>
    </BrowserRouter>
    
  )
}

export default App