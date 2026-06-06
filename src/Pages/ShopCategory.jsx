import React from 'react'
import { useParams } from 'react-router-dom'
import all_product from '../assets/All_product'
import Item from '../Components/Item/Item'

const ShopCategory = (props) => {
  return (
    <>
      <div className='shop-category'>
        <img className='shopcategory-banner' src={props.banner} alt="" />
        
        <div className="shopcategory-indexSort">
          <p>
            <span>Showing 1-12</span> out of 36 products
          </p>
          <div className="shopcategory-sort">
            Sort by <span>▼</span>
          </div>
        </div>
        
        <div className="shopcategory-products">
          {all_product.map((item, i) => {
            if (props.category === item.category) {
              return <Item 
                key={i} 
                id={item.id} 
                name={item.name} 
                image={item.image} 
                new_price={item.new_price} 
                old_price={item.old_price}
              />
            }
            else {
              return null
            }
          })}
        </div>
        
        <div className="shopcategory-loadmore">
          Explore More
        </div>
      </div>

      <style>{`
        .shopcategory-banner {
          display: block;
          margin: 30px auto;
          width: 82%;
        }
        .shopcategory-indexSort {
          display: flex;
          margin: 0px 170px;
          justify-content: space-between;
          align-items: center;
        }
        .shopcategory-sort {
          padding: 10px 20px;
          border-radius: 40px;
          border: 1px solid #888;
          cursor: pointer;
        }
        .shopcategory-indexSort p span {
          font-weight: 600;
        }
        .shopcategory-products {
          margin: 20px 170px;
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1fr;
          row-gap: 80px;
          column-gap: 30px;
        }
        .shopcategory-loadmore {
          display: flex;
          justify-content: center;
          align-items: center;
          margin: 150px auto;
          width: 233px;
          height: 69px;
          border-radius: 75px;
          background: #ededed;
          color: #787878;
          font-size: 18px;
          font-weight: 500;
          cursor: pointer;
        }
        @media(max-width: 1280px) {
          .shopcategory-banner {
            margin: 20px auto;
            width: 90%;
          }
          .shopcategory-indexSort {
            width: 90%;
            margin: auto;
          }
          .shopcategory-products {
            width: 90%;
            margin: 10px auto;
            row-gap: 40px;
          }
          .shopcategory-loadmore {
            margin: 100px auto;
            width: 200px;
            height: 60px;
            font-size: 16px;
          }
        }
        @media(max-width: 800px) {
          .shopcategory-banner {
            width: 95%;
          }
          .shopcategory-products {
            grid-template-columns: 1fr 1fr;
            gap: 20px;
          }
          .shopcategory-loadmore {
            margin: 60px auto;
            width: 150px;
            height: 40px;
            font-size: 13px;
          }
        }
      `}</style>
    </>
  )
}

export default ShopCategory