import React, { useState, useEffect, useContext } from 'react'
import logo from '../../assets/logo.png'
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShopContext } from '../../Context/ShopContext'

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 800);
  const {getTotalCartItems} = useContext(ShopContext);
  const [currentUser, setCurrentUser] = useState(null);

  // Login check karo
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    setCurrentUser(user);
  }, [location]); // location change pe re-check

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 800);
      if (window.innerWidth >= 800) {
        setMobileMenu(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const logout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    navigate('/');
    setMobileMenu(false);
  }

  return (
    <>
      <div className="navbar">
        <div className="nav-logo">
          <img src={logo} alt="logo" />
          <p>Shop<span>Now</span></p>
        </div>

        <div className="hamburger" onClick={() => setMobileMenu(!mobileMenu)}>
          {mobileMenu?
            <i className="fa-solid fa-xmark"></i> :
            <i className="fa-solid fa-bars"></i>
          }
        </div>

        <ul className="nav-menu">
          <li onClick={()=>setMobileMenu(false)}>
            <Link to="/" className={location.pathname === "/"? "active" : ""}>Home</Link>
          </li>

          <li onClick={()=>setMobileMenu(false)}>
            <Link to="/men" className={location.pathname === "/men"? "active" : ""}>Men</Link>
          </li>

          <li onClick={()=>setMobileMenu(false)}>
            <Link to="/women" className={location.pathname === "/women"? "active" : ""}>Women</Link>
          </li>

          <li onClick={()=>setMobileMenu(false)}>
            <Link to="/kids" className={location.pathname === "/kids"? "active" : ""}>Kids</Link>
          </li>

          {isMobile && (
            <>
              {currentUser?
                <>
                  <li className="mobile-user">Hi, {currentUser.username}</li>
                  <li onClick={logout}>
                    <button className="nav-btn login-btn mobile-btn">Logout</button>
                  </li>
                </>
                :
                <li onClick={()=>setMobileMenu(false)}>
                  <Link to="/signup">
                    <button className="nav-btn signup-btn mobile-btn">Sign Up</button>
                  </Link>
                </li>
              }
            </>
          )}
        </ul>

        <div className="nav-login-cart">
          {currentUser?
            <>
              <p className="nav-username">Hi, {currentUser.username}</p>
              <button onClick={logout} className="nav-btn login-btn">Logout</button>
            </>
            :
            <Link to="/signup">
              <button className="nav-btn signup-btn">Sign Up</button>
            </Link>
          }

          <Link to="/cart">
            <div className="cart-icon">
              <i className="fa-solid fa-cart-shopping"></i>
              <div className="cart-count">{getTotalCartItems()}</div>
            </div>
          </Link>
        </div>

        <div className="mobile-cart">
          <Link to="/cart">
            <i className="fa-solid fa-cart-shopping"></i>
            <div className="cart-count">{getTotalCartItems()}</div>
          </Link>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

        * {
          font-family: 'Poppins', sans-serif;
        }

      .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: ${isMobile? '14px 24px' : '18px 80px'};
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(12px);
          box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.1);
          border-bottom: 1px solid rgba(255, 255, 255, 0.18);
          position: sticky;
          top: 0;
          z-index: 1000;
        }

      .nav-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
        }

      .nav-logo img {
          width: ${isMobile? '45px' : '55px'};
          height: ${isMobile? '45px' : '55px'};
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

      .nav-logo p {
          color: #1a1a1a;
          font-size: ${isMobile? '22px' : '28px'};
          font-weight: 700;
          margin: 0;
          letter-spacing: -0.5px;
        }

      .nav-logo p span {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

      .hamburger {
          cursor: pointer;
          z-index: 101;
          display: ${isMobile? 'block' : 'none'};
          color: #1a1a1a;
          font-size: 28px;
          transition: transform 0.3s ease;
        }

      .hamburger:hover {
          transform: scale(1.1);
        }

      .nav-menu {
          display: ${isMobile? (mobileMenu? 'flex' : 'none') : 'flex'};
          flex-direction: ${isMobile? 'column' : 'row'};
          position: ${isMobile? 'absolute' : 'static'};
          top: ${isMobile? '75px' : 'auto'};
          left: ${isMobile? '0' : 'auto'};
          width: ${isMobile? '100%' : 'auto'};
          background: ${isMobile? 'rgba(255, 255, 255, 0.98)' : 'transparent'};
          backdrop-filter: ${isMobile? 'blur(20px)' : 'none'};
          box-shadow: ${isMobile? '0 10px 40px rgba(0,0,0,0.08)' : 'none'};
          align-items: center;
          list-style: none;
          gap: ${isMobile? '5px' : '8px'};
          margin: 0;
          padding: ${isMobile? '20px 0' : '0'};
          z-index: 100;
          border-radius: ${isMobile? '0 0 20px 20px' : '0'};
        }

      .nav-menu li a {
          text-decoration: none;
          color: #4a4a4a;
          font-size: 15px;
          font-weight: 500;
          padding: 10px 20px;
          border-radius: 12px;
          transition: all 0.3s ease;
          display: block;
        }

      .nav-menu li a:hover {
          color: #667eea;
          background: rgba(102, 126, 234, 0.08);
        }

      .nav-menu li a.active {
          color: #fff;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
        }

      .mobile-user {
          font-weight: 600;
          color: #667eea;
          padding: 10px 20px;
       }

      .nav-login-cart {
          display: ${isMobile? 'none' : 'flex'};
          align-items: center;
          gap: 16px;
        }

      .nav-username {
          font-weight: 600;
          color: #667eea;
          margin: 0;
       }

      .nav-btn {
          height: 44px;
          outline: none;
          border-radius: 14px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          letter-spacing: 0.3px;
        }

      .login-btn {
          width: 110px;
          border: 2px solid #e0e0e0;
          color: #4a4a4a;
          background: white;
        }

      .login-btn:hover {
          border-color: #667eea;
          color: #667eea;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.2);
        }

      .signup-btn {
          width: 110px;
          border: none;
          color: white;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
        }

      .signup-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(102, 126, 234, 0.5);
        }

      .mobile-btn {
          width: 220px;
          margin: 5px 0;
        }

      .cart-icon {
          position: relative;
          cursor: pointer;
          padding: 10px;
          border-radius: 12px;
          background: rgba(102, 126, 234, 0.08);
          transition: all 0.3s ease;
          color: #667eea;
          font-size: 24px;
        }

      .cart-icon:hover {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
        }

      .cart-count {
          width: ${isMobile? '18px' : '22px'};
          height: ${isMobile? '18px' : '22px'};
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 50%;
          font-size: ${isMobile? '10px' : '11px'};
          font-weight: 700;
          background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
          color: white;
          position: absolute;
          top: -5px;
          right: -5px;
          box-shadow: 0 2px 8px rgba(245, 87, 108, 0.5);
          border: 2px solid white;
        }

      .mobile-cart {
          display: ${isMobile? 'block' : 'none'};
          position: relative;
          cursor: pointer;
        }

      .mobile-cart a {
          color: #667eea;
          font-size: 22px;
        }
      `}</style>
    </>
  )
}

export default Navbar