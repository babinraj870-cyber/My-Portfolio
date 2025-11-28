import React from 'react'
import "./Contact.css"

const Contact = () => {
  return (
    <div className="contact-container">
<h2 className="title">Contact Me</h2>


<div className="contact-card">
<form className="contact-form">
<label>Name</label>
<input type="text" placeholder="Enter your name" required />


<label>Email</label>
<input type="email" placeholder="Enter your email" required />


<label>Message</label>
<textarea placeholder="Write your message" rows="5"></textarea>


<button type="submit">Send Message</button>
</form>
</div>
</div>
  )
}

export default Contact
