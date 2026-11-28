import React, { useEffect } from 'react'
import { useCart } from '../context/CartContext'
import formatCurrency from '../utils/formatCurrency'

export default function CartDrawer(){
  const { items, increment, decrement, removeItem, clearCart, subtotal, isOpen, closeCart } = useCart()

  useEffect(()=>{
	if(!isOpen) return undefined

	const handleKeyDown = event => {
	  if(event.key === 'Escape') closeCart()
	}

	window.addEventListener('keydown', handleKeyDown)
	return ()=>window.removeEventListener('keydown', handleKeyDown)
  },[isOpen, closeCart])

  if(!isOpen) return null

  return (
	<div className="modal-backdrop cart-backdrop" onClick={closeCart}>
	  <aside
		className="cart-drawer"
		role="dialog"
		aria-modal="true"
		aria-labelledby="cart-title"
		onClick={event=>event.stopPropagation()}
	  >
	  <div className="cart-heading">
		<h2 id="cart-title">Your cart</h2>
		<button className="dialog-close" aria-label="Close cart" onClick={closeCart}>×</button>
	  </div>
	  {items.length===0 ? (
		<div className="cart-empty">Your cart is empty</div>
	  ) : (
		<div>
		  {items.map(i=> (
			<div key={i.id} className="cart-item">
			  <div>
				<div style={{fontWeight:700}}>{i.name}</div>
				<div style={{color:'var(--muted)'}}>{formatCurrency(i.price * i.qty)}</div>
			  </div>
			  <div className="cart-item-controls">
				<button className="cat-btn" aria-label={`Decrease ${i.name} quantity`} onClick={()=>decrement(i.id)}>-</button>
				<div aria-live="polite">{i.qty}</div>
				<button className="cat-btn" aria-label={`Increase ${i.name} quantity`} onClick={()=>increment(i.id)}>+</button>
				<button className="cat-btn" onClick={()=>removeItem(i.id)}>Remove</button>
			  </div>
			</div>
		  ))}

		  <div className="cart-subtotal">
			<div>Subtotal</div>
			<div>{formatCurrency(subtotal)}</div>
		  </div>

		  <div className="cart-actions">
			<a className="btn" href="/checkout">Checkout</a>
			<button className="btn secondary" onClick={clearCart}>Clear cart</button>
		  </div>
		</div>
	  )}
	  </aside>
	</div>
  )
}
