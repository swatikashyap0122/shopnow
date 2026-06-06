import React from 'react'
import { products } from '../../assets/products'
import { Link } from 'react-router-dom'

const Popular = () => {
  const popularProducts = products.filter(item => item.category === "Women").slice(0, 4);

  return (
    <>
      <div className="popular">
        <h1>POPULAR IN WOMEN</h1>
        <hr />
        <div className="popular-products">
          {popularProducts.map((item) => (
            <div key={item.id} className="product-card">
              <Link to={`/product/${item.id}`}>
                <img src={item.image} alt={item.name} />
              </Link>
              <p>{item.name}</p>
              <div className="product-prices">
                <div className="product-price-new">₹{item.new_price}</div>
                <div className="product-price-old">₹{item.old_price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .popular {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          padding: 80px 80px;
        }
        .popular h1 {
          color: #171717;
          font-size: 50px;
          font-weight: 600;
          margin: 0;
        }
        .popular hr {
          width: 200px;
          height: 6px;
          border-radius: 10px;
          background: #252525;
          border: none;
        }
        .popular-products {
          margin-top: 50px;
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1fr;
          gap: 30px;
        }
        .product-card {
          width: 280px;
          transition: transform 0.3s;
        }
        .product-card:hover {
          transform: scale(1.05);
        }
        .product-card img {
          width: 100%;
          height: 350px;
          object-fit: cover;
          border-radius: 10px;
        }
        .product-card p {
          margin: 6px 0px;
          font-size: 16px;
          font-weight: 500;
        }
        .product-prices {
          display: flex;
          gap: 20px;
        }
        .product-price-new {
          color: #374151;
          font-size: 18px;
          font-weight: 600;
        }
        .product-price-old {
          color: #8c8c8c;
          font-size: 18px;
          font-weight: 500;
          text-decoration: line-through;
        }
        @media(max-width: 800px) {
          .popular {
            padding: 40px 20px;
          }
          .popular h1 {
            font-size: 30px;
          }
          .popular-products {
            grid-template-columns: 1fr 1fr;
            gap: 20px;
          }
          .product-card {
            width: 160px;
          }
          .product-card img {
            height: 200px;
          }
        }
      `}</style>
    </>
  )
}

export default Popular