import React, { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Thanks ${formData.name}! We'll contact you soon.`)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <div className='contact'>
      <div className="contact-container">
        <h1>Contact Us</h1>
        <p className="contact-subtitle">Have questions? We'd love to hear from you.</p>
        
        <div className="contact-content">
          <div className="contact-info">
            <h2>Get In Touch</h2>
            
            <div className="info-item">
              <i className="fa-solid fa-location-dot"></i>
              <div>
                <h3>Address</h3>
                <p>123 Fashion Street, Mumbai, India 400001</p>
              </div>
            </div>

            <div className="info-item">
              <i className="fa-solid fa-phone"></i>
              <div>
                <h3>Phone</h3>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="info-item">
              <i className="fa-solid fa-envelope"></i>
              <div>
                <h3>Email</h3>
                <p>support@shopnow.com</p>
              </div>
            </div>

            <div className="info-item">
              <i className="fa-solid fa-clock"></i>
              <div>
                <h3>Working Hours</h3>
                <p>Mon - Sat: 9:00 AM - 8:00 PM</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>Send Message</h2>
            <input 
              type="text" 
              name="name"
              placeholder="Your Name" 
              value={formData.name}
              onChange={handleChange}
              required 
            />
            <input 
              type="email" 
              name="email"
              placeholder="Your Email" 
              value={formData.email}
              onChange={handleChange}
              required 
            />
            <textarea 
              name="message"
              placeholder="Your Message" 
              rows="6"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>

      <style>{`
        .contact {
          min-height: 80vh;
          padding: 60px 0px;
          background: #fff;
        }
        .contact-container {
          max-width: 1200px;
          margin: auto;
          padding: 0px 20px;
        }
        .contact h1 {
          font-size: 48px;
          font-weight: 700;
          text-align: center;
          margin-bottom: 10px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .contact-subtitle {
          text-align: center;
          font-size: 18px;
          color: #666;
          margin-bottom: 50px;
        }
        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          margin-top: 40px;
        }
        .contact-info h2, .contact-form h2 {
          font-size: 28px;
          font-weight: 600;
          margin-bottom: 30px;
          color: #1a1a1a;
        }
        .info-item {
          display: flex;
          gap: 20px;
          margin-bottom: 30px;
          align-items: flex-start;
        }
        .info-item i {
          font-size: 24px;
          color: #667eea;
          margin-top: 5px;
        }
        .info-item h3 {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 5px;
          color: #1a1a1a;
        }
        .info-item p {
          font-size: 15px;
          color: #666;
        }
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .contact-form input, .contact-form textarea {
          padding: 15px 20px;
          border: 1px solid #e0e0e0;
          border-radius: 10px;
          font-size: 15px;
          font-family: inherit;
          outline: none;
          transition: all 0.3s ease;
        }
        .contact-form input:focus, .contact-form textarea:focus {
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }
        .contact-form button {
          padding: 15px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          border-radius: 10px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .contact-form button:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
        }
        @media(max-width: 900px) {
          .contact h1 { font-size: 32px; }
          .contact-content { grid-template-columns: 1fr; gap: 40px; }
        }
      `}</style>
    </div>
  )
}

export default Contact