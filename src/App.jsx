import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import img from "./assets/2.jpg"
import Card from "./assets/Pages/card.jsx"
import Addtocart from "./assets/Pages/Addtocart.jsx"
import Checkout from "./assets/Pages/Checkout.jsx"
import Header from './assets/Component/Header.jsx'
import Footer from './assets/Component/Footer.jsx'
import { Route, Routes } from 'react-router-dom'
function App() {
  

  return (
    
    <>
    <Routes>
      <Route path='/' element={
        <>
        <Header/>
        <div className="flex flex-wrap">
          <Card img={img} p=' Lawn Embroidered Suit H25dij' oldprice='3,000' newprice='2,000' />
          <Card img={img} p='Lawn Embroidered Suit H25dij' oldprice='3,000' newprice='2,000' />
          <Card img={img} p='Summer Lawn Collection 2026' oldprice='4,500' newprice='3,200' />
          <Card img={img} p='Printed Casual Suit' oldprice='2,800' newprice='1,900' />
          <Card img={img} p='Luxury Chiffon Dress' oldprice='6,000' newprice='4,500' />
          <Card img={img} p='Designer Party Wear Suit' oldprice='7,500' newprice='5,999' />
          <Card img={img} p='Cotton Daily Wear Suit' oldprice='2,200' newprice='1,600' />
          <Card img={img} p='Festive Eid Collection Suit' oldprice='5,500' newprice='3,999' />
          <Card img={img} p='Digital Printed Lawn Suit' oldprice='3,700' newprice='2,850' />
          <Card img={img} p='Premium Silk Suit' oldprice='8,000' newprice='6,200' />
          <Card img={img} p='Casual 2 Piece Suit' oldprice='2,500' newprice='1,750' />
          <Card img={img} p='Formal Office Wear Suit' oldprice='4,200' newprice='3,100' />
          <Card img={img} p='Branded Lawn Suit Limited' oldprice='6,800' newprice='5,200' />
        </div>
        <Footer/>
          </>
        }/>
        <Route path='/addtocart' element={<Addtocart/>}/>
        <Route path="/Checkout" element={<Checkout/>}/>
        </Routes>
        </>
        )
      }

export default App
