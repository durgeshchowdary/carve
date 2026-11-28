import React from 'react'

export default function Footer(){
  return (
	<footer className="site-footer">
	  <div className="container footer-inner">
		<div>
		  <div className="brand">CRAVE<span>.</span></div>
		  <p className="footer-tagline">A little joy, one meal at a time.</p>
		</div>
		<nav className="footer-links" aria-label="Footer navigation">
		  <a href="/#menu">Menu</a>
		  <a href="/#about">Our story</a>
		  <a href="/">Back to top ↑</a>
		</nav>
		<p className="footer-copyright">© {new Date().getFullYear()} CRAVE</p>
		<p className="footer-credit">
		  Made by Rahul Singh <span aria-hidden="true">·</span>{' '}
		  <a href="tel:9411154258">9411154258</a>
		</p>
	  </div>
	</footer>
  )
}
