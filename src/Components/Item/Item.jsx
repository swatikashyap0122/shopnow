import React from 'react'
import { Link } from 'react-router-dom'

const Item = (props) => {
  return (
    <>
      <div className='item'>
        <Link to={`/product/${props.id}`}>
          <img onClick={window.scrollTo(0,0)} src={props.image} alt="" />
        </Link>
        <p>{props.name}</p>
        <div className="item-prices">
          <div className="item-price-new">
            ${props.new_price}
          </div>
          <div className="item-price-old">
            ${props.old_price}
          </div>
        </div>
      </div>

      <style>{`
        .item {
          width: 280px;
          cursor: pointer;
        }
        .item p {
          margin: 6px 0px;
        }
        .item-prices {
          display: flex;
          gap: 20px;
        }
        .item-price-new {
          color: #374151;
          font-size: 18px;
          font-weight: 600;
        }
        .item-price-old {
          color: #8c8c8c;
          font-size: 18px;
          font-weight: 500;
          text-decoration: line-through;
        }
        .item:hover {
          transform: scale(1.05);
          transition: 0.6s;
        }
        .item img {
          width: 280px;
        }
        @media(max-width: 1280px) {
          .item { width: 220px; font-size: 14px; }
          .item img { width: 220px; }
          .item-price-old { font-size: 14px; }
          .item-price-new { font-size: 14px; }
        }
        @media(max-width: 800px) {
          .item { width: 160px; }
          .item img { width: 160px; }
          .item-price-old { font-size: 12px; }
          .item-price-new { font-size: 12px; }
        }
      `}</style>
    </>
  )
}

export default Item