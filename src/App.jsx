import React from 'react'
import Navbar from './Components/Navbar'
import Home from './Components/Home/Home'
import Footer from './Components/Footer'
import { BrowserRouter, Route, Routes } from 'react-router'
import About from './Components/About/About'
import Products from './Components/Products/Product'
import Services from './Components/Services/Services'
import Contact from './Components/Contact/Contact'
import Scroller from './Components/Scroller'
import Cart from './Components/Cart'
import Context from './Components/Context'
import Preloader from './Components/Preloader'
import Checkout from './Components/Checkout'

const App = () => {
  return (
   <BrowserRouter>
   <Context>
    <Preloader/>
      <Scroller/>
       <Navbar/>
              <Routes>
                <Route path='/' element={<Home/>}/>
                <Route path='/about' element={<About/>}/>
                <Route path='/products' element={<Products/>}/>
                <Route path='/services' element={<Services/>}/>
                <Route path='/contact' element={<Contact/>}/>
                <Route path='/cart' element={<Cart/>}/>
                <Route path='/checkout' element={<Checkout/>}/>

              </Routes>
        <Footer/>
      </Context>
    </BrowserRouter>
    
  )
}

export default App