import React from 'react'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <>
      <div className="hero">
        <div className="hero-left">
          <h2>NEW ARRIVALS ONLY</h2>
          <div className="hero-text">
            <p>new</p>
            <img src="https://cdn-icons-png.flaticon.com/512/3211/3211123.png" alt="wave" />
          </div>
          <div className="hero-text">
            <p>collections</p>
          </div>
          <div className="hero-text">
            <p>for everyone</p>
          </div>
          <Link to="/men">
            <button className="hero-btn">
              Shop Now <i className="fa-solid fa-arrow-right"></i>
            </button>
          </Link>
        </div>
        
        <div className="hero-right">
          <img 
            src="https://plus.unsplash.com/premium_photo-1683121271931-669e09a55414?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            alt="hero" 
          />
        </div>
      </div>

      <style>{`
        .hero {
          min-height: 90vh;
          background: linear-gradient(180deg, #fde1ff 0%, #e1ffea22 60%);
          display: flex;
          align-items: center;
          padding: 0 80px;
          gap: 50px;
        }

        .hero-left {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 20px;
          padding-left: 80px;
        }

        .hero-left h2 {
          color: #090909;
          font-size: 26px;
          font-weight: 600;
          letter-spacing: 2px;
          margin: 0;
        }

        .hero-text {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .hero-text p {
          color: #171717;
          font-size: 80px;
          font-weight: 700;
          line-height: 1.1;
          margin: 0;
        }

        .hero-text img {
          width: 80px;
          height: 80px;
        }

        .hero-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          width: 280px;
          height: 65px;
          border-radius: 50px;
          margin-top: 30px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          font-size: 18px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
        }

        .hero-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 35px rgba(102, 126, 234, 0.5);
        }

        .hero-right {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero-right img {
          width: 500px;
          height: 600px;
          object-fit: cover;
          border-radius: 30px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.15);
        }

        /* Mobile Responsive */
        @media(max-width: 800px) {
          .hero {
            flex-direction: column;
            padding: 40px 20px;
            gap: 30px;
          }
          
          .hero-left {
            padding-left: 0;
            align-items: center;
            text-align: center;
          }
          
          .hero-left h2 {
            font-size: 18px;
          }
          
          .hero-text p {
            font-size: 50px;
          }
          
          .hero-text img {
            width: 50px;
            height: 50px;
          }
          
          .hero-btn {
            width: 220px;
            height: 55px;
            font-size: 16px;
          }
          
          .hero-right img {
            width: 300px;
            height: 400px;
          }
        }
      `}</style>
    </>
  )
}

export default Hero