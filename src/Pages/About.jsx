import React from 'react'

const About = () => {
  return (
    <div className='about'>
      <div className="about-container">
        <h1>About ShopNow</h1>
        
        <div className="about-section">
          <h2>Who We Are</h2>
          <p>
            Welcome to <strong>ShopNow</strong> - your one-stop destination for the latest fashion trends. 
            We started in 2026 with a simple mission: to make quality fashion accessible and affordable for everyone.
          </p>
        </div>

        <div className="about-section">
          <h2>Our Mission</h2>
          <p>
            To deliver high-quality, trendy clothing at unbeatable prices. We believe fashion should be fun, 
            expressive, and available to all. Every product is carefully curated by our team.
          </p>
        </div>

        <div className="about-section">
          <h2>Why Choose Us?</h2>
          <div className="about-features">
            <div className="feature">
              <i className="fa-solid fa-truck-fast"></i>
              <h3>Fast Delivery</h3>
              <p>Get your orders within 3-5 business days</p>
            </div>
            <div className="feature">
              <i className="fa-solid fa-arrow-rotate-left"></i>
              <h3>Easy Returns</h3>
              <p>7-day hassle-free return policy</p>
            </div>
            <div className="feature">
              <i className="fa-solid fa-headset"></i>
              <h3>24/7 Support</h3>
              <p>We're here to help you anytime</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about {
          min-height: 80vh;
          padding: 60px 0px;
          background: #fff;
        }
        .about-container {
          max-width: 1000px;
          margin: auto;
          padding: 0px 20px;
        }
        .about h1 {
          font-size: 48px;
          font-weight: 700;
          text-align: center;
          margin-bottom: 50px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .about-section {
          margin-bottom: 50px;
        }
        .about-section h2 {
          font-size: 28px;
          font-weight: 600;
          margin-bottom: 15px;
          color: #1a1a1a;
        }
        .about-section p {
          font-size: 16px;
          line-height: 1.8;
          color: #4a4a4a;
        }
        .about-features {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 30px;
          margin-top: 30px;
        }
        .feature {
          text-align: center;
          padding: 30px 20px;
          border-radius: 20px;
          background: rgba(102, 126, 234, 0.05);
          transition: all 0.3s ease;
        }
        .feature:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(102, 126, 234, 0.2);
        }
        .feature i {
          font-size: 40px;
          color: #667eea;
          margin-bottom: 15px;
        }
        .feature h3 {
          font-size: 20px;
          margin-bottom: 10px;
          color: #1a1a1a;
        }
        .feature p {
          font-size: 14px;
          color: #666;
        }
        @media(max-width:800px){
          .about h1 { font-size: 32px; }
          .about-features { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}

export default About