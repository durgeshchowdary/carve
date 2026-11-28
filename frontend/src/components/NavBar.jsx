import React from 'react'
import { useCart } from '../context/CartContext'

export default function NavBar(){
  const { items, openCart } = useCart()
  const count = items.reduce((s,i)=>s + i.qty, 0)

  return (
	<>
	<div className="announcement-strip">
	  <span>Good food. Right when you need it.</span>
	  <a href="/#menu">See what’s cooking <span aria-hidden="true">→</span></a>
	</div>
	<header className="site-header">
	  <div className="container site-header-inner">
		<a className="brand" href="/" aria-label="CRAVE home">CRAVE<span>.</span></a>
		<nav className="primary-nav" aria-label="Main navigation">
		  <a href="/#menu">Menu</a>
		  <a href="/#about">Our story</a>
		  <a href="/#why-crave">Why CRAVE</a>
		</nav>
		<div className="header-actions">
		  <a className="signup-link" href="/signup">Sign up <span aria-hidden="true">↗</span></a>
		  <button type="button" className="btn cart-btn" aria-label={`Open cart, ${count} items`} onClick={openCart}>
			Your bag <span className="cart-indicator">{count}</span>
		  </button>
		</div>
	  </div>
	</header>
	</>
  )
}
