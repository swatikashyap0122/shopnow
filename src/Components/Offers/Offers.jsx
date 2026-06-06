import React from 'react'
import { Link } from 'react-router-dom'

const Offers = () => {
  return (
    <>
      <div className="offers">
        <div className="offers-left">
          <h1>Exclusive</h1>
          <h1>Offers For You</h1>
          <p>ONLY ON BEST SELLERS PRODUCTS</p>
          <Link to="/women">
            <button>Check Now</button>
          </Link>
        </div>
        <div className="offers-right">
          <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500&auto=format&fit=crop" alt="Exclusive Offers" />
        </div>
      </div>

      <style>{`
        .offers {
          width: 85%;
          height: 60vh;
          display: flex;
          margin: auto;
          padding: 0px 140px;
          margin-bottom: 150px;
          background: linear-gradient(180deg, #fde1ff 0%, #e1ffea22 60%);
          border-radius: 20px;
          overflow: hidden;
        }
        .offers-left {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .offers-left h1 {
          color: #171717;
          font-size: 80px;
          font-weight: 600;
          margin: 0;
          line-height: 1.1;
        }
        .offers-left p {
          color: #171717;
          font-size: 22px;
          font-weight: 600;
          margin-top: 10px;
        }
        .offers-left button {
          width: 282px;
          height: 70px;
          border-radius: 35px;
          background: #ff4141;
          border: none;
          color: white;
          font-size: 22px;
          font-weight: 500;
          margin-top: 30px;
          cursor: pointer;
          transition: 0.3s;
        }
        .offers-left button:hover {
          transform: scale(1.05);
          background: #e63939;
        }
        .offers-right {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: flex-end;
        }
        .offers-right img {
          width: 450px;
          height: 100%;
          object-fit: cover;
        }
        @media(max-width: 1280px) {
          .offers {
            padding: 0px 80px;
            margin-bottom: 120px;
          }
          .offers-left h1 {
            font-size: 50px;
          }
          .offers-right img {
            width: 350px;
          }
        }
        @media(max-width: 800px) {
          .offers {
            flex-direction: column;
            height: auto;
            padding: 40px;
            margin-bottom: 80px;
          }
          .offers-left {
            align-items: center;
            text-align: center;
            margin-bottom: 30px;
          }
          .offers-left h1 {
            font-size: 40px;
          }
          .offers-left p {
            font-size: 16px;
          }
          .offers-left button {
            width: 200px;
            height: 50px;
            font-size: 16px;
          }
          .offers-right {
            justify-content: center;
          }
          .offers-right img {
            width: 100%;
            height: 250px;
            border-radius: 20px;
          }
        }
      `}</style>
    </>
  )
}

export default Offers