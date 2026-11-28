import React, { useState } from 'react'

export default function SignupPage(){
  const [message, setMessage] = useState('')

  function handleSubmit(event){
	event.preventDefault()
	const formData = new FormData(event.currentTarget)

	if(formData.get('password') !== formData.get('confirmPassword')){
	  setMessage('Those passwords do not match. Please try again.')
	  return
	}

	setMessage('This signup preview is ready, but account creation is not connected yet. No account has been created.')
  }

  return (
	<main className="account-page container">
	  <section className="account-card" aria-labelledby="signup-title">
		<div className="account-copy">
		  <p className="section-eyebrow">YOUR NEXT FAVORITE MEAL</p>
		  <h1 id="signup-title">Make room for <em>good food.</em></h1>
		  <p>Create a CRAVE account to keep your favorite meals close. This preview does not save account details.</p>
		  <div className="account-note">
			<span aria-hidden="true">✦</span>
			<span>One thoughtful meal can turn an ordinary day around.</span>
		  </div>
		</div>

		<form className="account-form" onSubmit={handleSubmit}>
		  <div className="form-heading">
			<h2>Create your account</h2>
			<p>Join us for the good stuff.</p>
		  </div>
		  <label className="form-field">
			<span>Your name</span>
			<input autoComplete="name" name="name" placeholder="Jamie Parker" required />
		  </label>
		  <label className="form-field">
			<span>Email address</span>
			<input autoComplete="email" name="email" placeholder="you@example.com" required type="email" />
		  </label>
		  <label className="form-field">
			<span>Password</span>
			<input autoComplete="new-password" minLength="8" name="password" placeholder="At least 8 characters" required type="password" />
		  </label>
		  <label className="form-field">
			<span>Confirm password</span>
			<input autoComplete="new-password" minLength="8" name="confirmPassword" placeholder="Enter your password again" required type="password" />
		  </label>
		  <label className="form-checkbox">
			<input name="updates" type="checkbox" />
			<span>Send me the occasional menu update. No spam, ever.</span>
		  </label>
		  <button className="btn form-submit" type="submit">Create account <span aria-hidden="true">→</span></button>
		  {message && <p className="status-message form-status" role="status">{message}</p>}
		  <p className="form-footnote">Already have an account? <span>Sign in will be available when accounts are connected.</span></p>
		</form>
	  </section>
	</main>
  )
}
