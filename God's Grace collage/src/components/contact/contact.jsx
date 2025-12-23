import React from 'react'
import './contact.css'

const contact = () => {
  return (
    <div className='contact'>
      <div className="contact-col">
        <h3>Send us a message</h3>
        <p>Feel free to reach out through contact form or find our contact information below. Your feedback,questions, and suggestions are important to us as we strive to provide exceptional service to our university community.</p>
        <ul>
            <li>contact@God'sGraceCollage.org</li>
            <li>+1 123-456-7890</li>
            <li>77 Massachusetts Ave, Cambridge<br/> MA 02139, United States</li>
        </ul>
      </div>
      <div className="contact-col">
        <form>
            <label>Your Name</label>
            <input type="text" name='name' placeholder='Enter your name' required/>
            <label>Phone Number</label>
            <input type="tel" name='Phone' placeholder='Enter your mobile number' required/>
            <label>Write your message here</label>
            <input name='message' rows='6' placeholder='enter your message' required></input>
            <button type='submit' className='btn dark-btn'>Submit now</button>
        </form>
        <span>sending...</span>
      </div>
    </div>
  )
}

export default contact

