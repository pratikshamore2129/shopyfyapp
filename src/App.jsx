import React from 'react'
import Home from './Pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Products from './Pages/Products'
import Category from './Pages/Category'
import ProductDetailPage from './Pages/ProductDetailPage'
import AddToCart from './Pages/AddToCart'

export default function App() {
  return (
    <>
     <BrowserRouter>
     <Navbar/>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/products' element={<Products/>}/>
      <Route path='/addtocart' element={<AddToCart/>}/>
      <Route path='/category' element={<Category/>}/>
      <Route path='/productDetail/:id' element={<ProductDetailPage/>}/>
      <Route path='/addToCart' element={<AddToCart/>}/>
     </Routes>

     </BrowserRouter>

     {/* <BrowserRouter>
      <Header/>
      <Routes>
       <Route path='/addtocart' element={<AddToCart/>}    />
      <Route path='/' element={<Home/>}    />
      <Route path='/product' element={<Products/>}    />
      <Route path='/category' element={<Category/>}    />
      <Route path='/addtocart' element={<AddToCart/>}    />


      </Routes>
      </BrowserRouter> */}
    </>
  )
}
