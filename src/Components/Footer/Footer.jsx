import React from 'react'
import { Link } from 'react-router-dom'
import { FaInstagram, FaPinterest, FaWhatsapp } from 'react-icons/fa'

const Footer = () => {
  return (
    <>
      <div className='footer'>
        <div className="footer-logo">
          <p>ShopNow</p>
        </div>
        
        <ul className="footer-links">
          <li><Link to="/about">Company</Link></li>
          <li><Link to="/men">Products</Link></li>
          <li><Link to="/contact">Offices</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
        
        <div className="footer-social-icon">
          <div className="footer-icons-container">
            <FaInstagram />
          </div>
          <div className="footer-icons-container">
            <FaPinterest />
          </div>
          <div className="footer-icons-container">
            <FaWhatsapp />
          </div>
        </div>
        
        <div className="footer-copyright">
          <hr />
          <p>Copyright @ 2026 - All Right Reserved.</p>
        </div>
      </div>

      <style>{`
        .footer {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 50px;
          padding-top: 50px;
          background: #f6f6f6;
        }
        .footer-logo {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .footer-logo p {
          color: #383838;
          font-size: 46px;
          font-weight: 700;
        }
        .footer-links {
          display: flex;
          list-style: none;
          gap: 50px;
          color: #252525;
          font-size: 20px;
          padding: 0;
        }
        .footer-links li {
          cursor: pointer;
        }
        .footer-links li a {
          text-decoration: none;
          color: #252525;
        }
        .footer-links li a:hover {
          color: #667eea;
        }
        .footer-social-icon {
          display: flex;
          flex-direction: row;
          gap: 20px;
          align-items: center;
          justify-content: center;
        }
        .footer-icons-container {
          padding: 10px;
          background: #fbfbfb;
          border: 1px solid #ebebeb;
          border-radius: 6px;
          font-size: 22px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }
        .footer-icons-container:hover {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          transform: translateY(-2px);
        }
        .footer-copyright {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 30px;
          width: 100%;
          margin-bottom: 30px;
          color: #1a1a1a;
          font-size: 20px;
        }
        .footer-copyright hr {
          width: 80%;
          border: none;
          border-radius: 10px;
          height: 3px;
          background: #c7c7c7;
        }
        @media(max-width: 800px) {
          .footer {
            gap: 20px;
          }
          .footer-logo p {
            font-size: 25px;
          }
          .footer-links {
            font-size: 14px;
            gap: 10px;
            flex-wrap: wrap;
            justify-content: center;
            padding: 0px 20px;
          }
          .footer-copyright {
            font-size: 13px;
          }
        }
      `}</style>
    </>
  )
}

export default Footer