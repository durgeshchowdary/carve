import React, { useMemo, useState } from 'react'
import menuData from '../data/menu'
import FoodCard from './FoodCard'
import Categories from './Categories'

export default function Menu(){
  const [active, setActive] = useState('All')

  const categories = useMemo(()=> ['All', ...Array.from(new Set(menuData.map(m=>m.category)))] ,[])

  const items = useMemo(()=>{
	if(active==='All') return menuData
	return menuData.filter(m=>m.category===active)
  },[active])

  return (
  <section id="menu" className="menu-section">
	  <div className="section-heading">
		<div>
		  <p className="section-eyebrow">MADE FOR YOUR MOOD</p>
		  <h2>Good things are<br className="mobile-break" /> on the menu.</h2>
		  <p className="section-description">The familiar favorites you love, plus a few worth discovering.</p>
		</div>
		<p className="menu-count"><span>{items.length.toString().padStart(2, '0')}</span> things to crave</p>
	  </div>
	  <Categories categories={categories} active={active} onChange={setActive} />

	  <div className="menu-grid">
		{items.map(i=> <FoodCard key={i.id} item={i} />)}
	  </div>
	</section>
  )
}
