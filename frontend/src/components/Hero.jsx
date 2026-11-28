import React from 'react'
import menuData from '../data/menu'
import formatCurrency from '../utils/formatCurrency'

const featuredDish = menuData.find(item => item.id === 'rice-1')

export default function Hero() {
  return (
	<section className="hero" aria-labelledby="hero-title">
	  <div className="hero-copy">
		<p className="hero-eyebrow"><span aria-hidden="true" /> Welcome to CRAVE</p>
		<h1 id="hero-title">Your cravings,<br /><em>answered.</em></h1>
		<p className="hero-description">A generous little menu of familiar favorites, made fresh for the moments you want something really good.</p>
		<div className="hero-actions">
		  <a className="btn" href="#menu">Find your favorite <span aria-hidden="true">↗</span></a>
		  <a className="text-link" href="#about">Get to know us <span aria-hidden="true">↓</span></a>
		</div>
		<div className="hero-promises" aria-label="What to expect">
		  <span><i aria-hidden="true">✳</i> Made with care</span>
		  <span><i aria-hidden="true">✳</i> Something for every mood</span>
		</div>
	  </div>
	  <div className="hero-visual">
		<img
		  className="hero-photo"
		  src={featuredDish.image}
		  alt="Chicken dum biryani, one of CRAVE's kitchen favorites"
		  fetchpriority="high"
		/>
		<div className="hero-photo-label">
		  <span className="photo-kicker">A CRAVE FAVORITE</span>
		  <div className="photo-caption">
			<div>
			  <strong>{featuredDish.name}</strong>
			  <span>Slow-cooked. Full of flavor.</span>
			</div>
			<span className="photo-price">{formatCurrency(featuredDish.price)}</span>
		  </div>
		</div>
		<div className="hero-stamp" aria-hidden="true"><span>GOOD FOOD</span><strong>good<br />mood</strong><span>EST. WITH LOVE</span></div>
	  </div>
	</section>
  )
}
