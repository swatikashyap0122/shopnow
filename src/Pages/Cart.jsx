import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'
import { Link } from 'react-router-dom'

const Cart = () => {
  const { all_product, cartItems, addToCart, removeFromCart, getTotalCartAmount, getTotalCartItems } = useContext(ShopContext)

  if (getTotalCartItems() === 0) {
    return (
      <div className="cart-empty">
        <div className="cart-empty-icon">🛒</div>
        <h2>Your Cart is Empty</h2>
        <p>Looks like you haven't added anything to your cart yet.</p>
        <p>Browse our categories and discover our best deals!</p>
        <Link to="/">
          <button className="cart-empty-btn">START SHOPPING</button>
        </Link>

        <style>{`
          .cart-empty {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            margin: 100px auto;
            padding: 60px 20px;
            text-align: center;
            max-width: 500px;
          }
          .cart-empty-icon {
            font-size: 80px;
            margin-bottom: 20px;
            opacity: 0.3;
          }
          .cart-empty h2 {
            font-size: 32px;
            font-weight: 600;
            color: #171717;
            margin-bottom: 10px;
          }
          .cart-empty p {
            font-size: 16px;
            color: #666;
            margin: 5px 0px;
          }
          .cart-empty-btn {
            padding: 15px 40px;
            background: #ff5a5a;
            color: white;
            border: none;
            margin-top: 30px;
            cursor: pointer;
            font-size: 16px;
            font-weight: 600;
            border-radius: 50px;
            transition: all 0.3s ease;
          }
          .cart-empty-btn:hover {
            background: #e64a4a;
            transform: scale(1.05);
            box-shadow: 0 5px 15px rgba(255, 90, 90, 0.4);
          }
        `}</style>
      </div>
    )
  }

  return (
    <div className='cart'>
      <div className="cart-items">
        <div className="cart-items-header">
          <p>Products</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <hr />
        {all_product.map((e) => {
          if (cartItems[e.id] > 0) {
            return (
              <div key={e.id}>
                <div className="cart-items-format cart-items-header">
                  <Link to={`/product/${e.id}`}>
                    <img 
                      src={e.image} 
                      alt={e.name} 
                      className='cart-icon-product'
                      onError={(event) => {
                        event.target.src = "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&auto=format"
                      }}
                    />
                  </Link>
                  <p>{e.name}</p>
                  <p>₹{e.new_price}</p>
                  <div className="cart-items-quantity-control">
                    <button onClick={() => { removeFromCart(e.id) }}>-</button>
                    <span>{cartItems[e.id]}</span>
                    <button onClick={() => { addToCart(e.id) }}>+</button>
                  </div>
                  <p>₹{e.new_price * cartItems[e.id]}</p>
                  <p className='cart-items-remove' onClick={() => { 
                    for(let i=0; i<cartItems[e.id]; i++){
                      removeFromCart(e.id)
                    }
                  }}>❌</p>
                </div>
                <hr />
              </div>
            )
          }
          return null
        })}
      </div>

      <div className="cart-down">
        <div className="cart-total">
          <h1>Cart Totals</h1>
          <div>
            <div className="cart-total-item">
              <p>Subtotal</p>
              <p>₹{getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cart-total-item">
              <p>Shipping Fee</p>
              <p>Free</p>
            </div>
            <hr />
            <div className="cart-total-item">
              <h3>Total</h3>
              <h3>₹{getTotalCartAmount()}</h3>
            </div>
          </div>
          <button>PROCEED TO CHECKOUT</button>
        </div>
      </div>

      <style>{`
       .cart {
          margin: 80px 100px;
        }
       .cart hr {
          height: 2px;
          background: #e2e2e2;
          border: 0;
        }
       .cart-items-header {
          display: grid;
          grid-template-columns: 0.5fr 2fr 1fr 1fr 1fr 1fr;
          align-items: center;
          gap: 75px;
          padding: 20px 0px;
          color: #454545;
          font-size: 18px;
          font-weight: 600;
        }
       .cart-items-format {
          font-size: 16px;
          font-weight: 500;
        }
       .cart-icon-product {
          height: 80px;
          width: 70px;
          object-fit: cover;
          border-radius: 5px;
        }
       .cart-items-quantity-control {
          display: flex;
          align-items: center;
          gap: 10px;
          border: 2px solid #ebebeb;
          width: 100px;
          justify-content: center;
          border-radius: 5px;
        }
       .cart-items-quantity-control button {
          border: none;
          background: transparent;
          padding: 10px 12px;
          cursor: pointer;
          font-size: 18px;
          font-weight: 600;
        }
       .cart-items-quantity-control button:active {
          background: #f1f1f1;
       }
       .cart-items-quantity-control span {
          width: 20px;
          text-align: center;
          font-weight: 600;
       }
       .cart-items-remove {
          cursor: pointer;
          margin: 0px 20px;
          font-size: 18px;
          transition: 0.3s;
        }
       .cart-items-remove:hover {
          transform: scale(1.2);
       }
       .cart-down {
          display: flex;
          margin: 100px 0px;
        }
       .cart-total {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 40px;
        }
       .cart-total-item {
          display: flex;
          justify-content: space-between;
          padding: 15px 0px;
        }
       .cart-total button {
          width: 260px;
          height: 58px;
          border: none;
          background: #ff5a5a;
          color: #fff;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          border-radius: 5px;
          transition: 0.3s;
        }
        .cart-total button:hover {
          background: #e64a4a;
        }
        .cart-total button:active {
          transform: scale(0.98);
        }
        @media(max-width:1280px){
          .cart { margin: 60px 50px; }
          .cart-items-header { grid-template-columns: 0.5fr 2fr 0.5fr 1fr 0.5fr 0.5fr; gap: 40px; }
        }
        @media(max-width:800px){
         .cart { margin: 60px 20px; }
         .cart-items-header { grid-template-columns: 0.5fr 3fr 0.5fr; gap: 10px; font-size: 14px; }
         .cart-items-header p:nth-child(3),.cart-items-header p:nth-child(4),.cart-items-header p:nth-child(5) { display: none; }
         .cart-items-format p:nth-child(3),.cart-items-format p:nth-child(4),.cart-items-format p:nth-child(5) { display: none; }
         .cart-items-format { grid-template-columns: 0.5fr 3fr 0.5fr; }
         .cart-down { flex-direction: column; }
         .cart-total button { width: 100%; }
        }
      `}</style>
    </div>
  )
}

export default Cart