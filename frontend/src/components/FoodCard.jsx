import React from 'react'
import { useCart } from '../context/CartContext'
import formatCurrency from '../utils/formatCurrency'

export default function FoodCard({ item }) {
  const { addItem } = useCart()

  return (
	<article className="card" aria-labelledby={item.id}>
	  <div className="food-card-image">
		<img src={item.image} alt={item.name} loading="lazy" decoding="async" />
		<span className="food-card-category">{item.category}</span>
	  </div>
	  <div className="food-card-content">
		<h3 id={item.id}>{item.name}</h3>
		<p className="food-card-description">{item.description}</p>
		<div className="food-card-footer">
		  <span className="price">{formatCurrency(item.price)}</span>
		  <button type="button" className="add-button" aria-label={`Add ${item.name} to your bag`} onClick={()=>addItem(item)}>
			<span>Add to bag</span><span className="add-icon" aria-hidden="true">+</span>
		  </button>
		</div>
	  </div>
	</article>
  )
}
