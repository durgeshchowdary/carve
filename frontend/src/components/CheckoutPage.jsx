import React, { useState } from 'react'
import { useCart } from '../context/CartContext'
import formatCurrency from '../utils/formatCurrency'

export default function CheckoutPage(){
  const { items, subtotal } = useCart()
  const [message, setMessage] = useState('')

  function handleSubmit(event){
	event.preventDefault()
	setMessage('Payment is not connected yet. No order has been placed and no payment has been collected.')
  }

  if(items.length === 0){
	return (
	  <main className="checkout-page container">
		<section className="checkout-empty">
		  <p className="section-eyebrow">YOUR BAG IS WAITING</p>
		  <h1>Nothing to check out <em>just yet.</em></h1>
		  <p>Add a dish you love and it will be waiting here.</p>
		  <a className="btn" href="/#menu">Explore the menu <span aria-hidden="true">→</span></a>
		</section>
	  </main>
	)
  }

  return (
	<main className="checkout-page container">
	  <div className="checkout-header">
		<div>
		  <p className="section-eyebrow">ALMOST THE BEST PART</p>
		  <h1>Good food, <em>on its way.</em></h1>
		</div>
		<a className="checkout-back-link" href="/#menu">← Back to menu</a>
	  </div>

	  <div className="checkout-layout">
		<form className="checkout-form" onSubmit={handleSubmit}>
		  <section className="checkout-section">
			<div className="checkout-section-heading">
			  <span className="checkout-step">01</span>
			  <div>
				<h2>Where should we bring it?</h2>
				<p>Your details are only used for this checkout preview.</p>
			  </div>
			</div>
			<div className="form-grid">
			  <label className="form-field">
				<span>Full name</span>
				<input autoComplete="name" name="name" placeholder="Jamie Parker" required />
			  </label>
			  <label className="form-field">
				<span>Phone number</span>
				<input autoComplete="tel" name="phone" placeholder="+91 98765 43210" required type="tel" />
			  </label>
			  <label className="form-field form-field-wide">
				<span>Street address</span>
				<input autoComplete="street-address" name="address" placeholder="House number and street" required />
			  </label>
			  <label className="form-field">
				<span>City</span>
				<input autoComplete="address-level2" name="city" placeholder="Bengaluru" required />
			  </label>
			  <label className="form-field">
				<span>Postal code</span>
				<input autoComplete="postal-code" inputMode="numeric" name="postalCode" placeholder="560001" required />
			  </label>
			  <label className="form-field form-field-wide">
				<span>Delivery notes <small>(optional)</small></span>
				<textarea name="notes" placeholder="Anything we should know?" rows="3" />
			  </label>
			</div>
		  </section>

		  <section className="checkout-section payment-preview">
			<div className="checkout-section-heading">
			  <span className="checkout-step">02</span>
			  <div>
				<h2>Payment</h2>
				<p>Payment options will appear when checkout is connected.</p>
			  </div>
			</div>
			<div className="payment-note">
			  <span aria-hidden="true">◈</span>
			  <p>This is a checkout preview. We do not collect card details or process payments here.</p>
			</div>
		  </section>

		  <button className="btn form-submit" type="submit">Continue to payment <span aria-hidden="true">→</span></button>
		  {message && <p className="status-message form-status" role="status">{message}</p>}
		</form>

		<aside className="order-summary" aria-labelledby="order-summary-title">
		  <div className="order-summary-heading">
			<h2 id="order-summary-title">Your order</h2>
			<span>{items.reduce((count, item)=>count + item.qty, 0)} items</span>
		  </div>
		  <div className="order-items">
			{items.map(item=>(
			  <div className="order-item" key={item.id}>
				<div className="order-item-quantity">{item.qty}</div>
				<div className="order-item-name">{item.name}</div>
				<div className="order-item-price">{formatCurrency(item.price * item.qty)}</div>
			  </div>
			))}
		  </div>
		  <div className="order-totals">
			<div><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
			<div><span>Delivery</span><span className="order-calculated">Calculated later</span></div>
			<div className="order-total"><strong>Food subtotal</strong><strong>{formatCurrency(subtotal)}</strong></div>
		  </div>
		  <p className="order-summary-note">Delivery and taxes are not included. No order is placed from this preview.</p>
		</aside>
	  </div>
	</main>
  )
}
