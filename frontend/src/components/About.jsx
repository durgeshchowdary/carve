import React from 'react'
import menuData from '../data/menu'

export default function About() {
  return (
	<section id="about" className="story-section">
	  <div className="story-copy">
		<p className="section-eyebrow">A LITTLE ABOUT US</p>
		<h2>Life’s busy.<br /><em>Dinner shouldn’t be.</em></h2>
		<p>CRAVE is here for the end-of-day exhale, the “what are we eating?” moment, and every little craving in between.</p>
		<p>We bring a thoughtful mix of comfort-food classics to your table—so choosing something delicious is the easiest part of your day.</p>
		<a className="story-link" href="#menu">Take a look at the menu <span aria-hidden="true">→</span></a>
	  </div>
	  <div className="story-visual">
		<img src={menuData[0].image} alt="Paneer tikka, prepared with care" loading="lazy" decoding="async" />
		<div className="story-note"><span>THE CRAVE WAY</span><strong>Good food,<br />no big occasion.</strong></div>
	  </div>
	</section>
  )
}
