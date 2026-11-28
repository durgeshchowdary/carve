import React from 'react'

export default function Categories({ categories = ['All','Pizza','Burgers','Sides','Drinks'], active='All', onChange=()=>{} }){
  return (
	<div className="categories" role="group" aria-label="Filter menu by category">
	  {categories.map(cat=> (
		<button
		  key={cat}
		  type="button"
		  className={`cat-btn${cat===active ? ' active' : ''}`}
		  aria-pressed={cat===active}
		  onClick={()=>onChange(cat)}
		>{cat}</button>
	  ))}
	</div>
  )
}
