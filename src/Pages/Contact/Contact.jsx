import React from 'react'
import './contact.css'
const Contact = () => {
  return (
    <div className='contact'>
      <form action="https://formspree.io/f/mgayaqlw" method='Post' >
        <input type="text" placeholder='Enter Your Name' name='username' required/>
        <input type="text" placeholder='Email' name="email" id="" required/>
      <textarea name="message" placeholder="Message" required></textarea>
      <button>Submit</button>
      </form>
    </div>
  )
}

export default Contact
