import React from 'react'

const highlights = [
  {
	id: 'care',
	number: '01',
	title: 'Made with care',
	text: 'A little attention goes a long way. Every dish is made to bring comfort to the table.'
  },
  {
	id: 'variety',
	number: '02',
	title: 'For every kind of craving',
	text: 'From a quick bite to a proper feast, find something that feels just right.'
  },
  {
	id: 'your-order',
	number: '03',
	title: 'Your order, your way',
	text: 'Pick your favorites, build your bag, and make dinner yours.'
  }
]

export default function Highlights() {
  return (
	<section id="why-crave" className="highlights-section">
	  <div className="highlights-heading">
		<p className="section-eyebrow">WHY CRAVE</p>
		<h2>A little more<br /><em>good in your day.</em></h2>
	  </div>
	  <div className="highlights-grid">
		{highlights.map(highlight => (
		  <article className="highlight-card" key={highlight.id}>
			<span className="highlight-number">{highlight.number}</span>
			<h3>{highlight.title}</h3>
			<p>{highlight.text}</p>
		  </article>
		))}
	  </div>
	</section>
  )
}
