import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Home from './pages/Home';
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AllProductsPage from './pages/AllProductsPage'
import ProductDetailsPage from './pages/ProductsDetailsPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import HelpCenterPage from './pages/HelpCenterPage'

function App() {
  

  return (
    <>
  <Navbar/>
    <Router>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/allproductspage' element={<AllProductsPage/>} />
        <Route path='/productdetailspage' element={<ProductDetailsPage/>} />
        <Route path='/cartpage' element={<CartPage/>} />
        <Route path='/checkoutpage' element={<CheckoutPage/>} />
        <Route path='/helpcenterpage' element={<HelpCenterPage/>} />
      </Routes>
    </Router>
  <Footer/>
    </>
  )
}

export default App
