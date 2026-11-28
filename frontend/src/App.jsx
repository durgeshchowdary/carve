import React from 'react'
import './styles.css'
import { CartProvider } from './context/CartContext'
import NavBar from './components/NavBar'
import Hero from './components/Hero'
import Menu from './components/Menu'
import CartDrawer from './components/CartDrawer'
import About from './components/About'
import Highlights from './components/Highlights'
import Footer from './components/Footer'
import SignupPage from './components/SignupPage'
import CheckoutPage from './components/CheckoutPage'

function HomePage(){
  return (
	<main className="container">
	  <Hero />
	  <Menu />
	  <About />
	  <Highlights />
	</main>
  )
}

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'

  return (
	<CartProvider>
	<div id="top">
	  <NavBar />
	  {pathname === '/signup' ? <SignupPage /> : pathname === '/checkout' ? <CheckoutPage /> : <HomePage />}
	  <Footer />
	  <CartDrawer />
	</div>
	</CartProvider>
  )
}
