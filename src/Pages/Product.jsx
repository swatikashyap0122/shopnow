import React, { useContext } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ShopContext } from '../Context/ShopContext'

const Product = () => {
  const {all_product, addToCart} = useContext(ShopContext)
  const {productId} = useParams()
  const product = all_product.find((e)=> e.id === Number(productId))

  if(!product){
    return <div style={{marginTop:"100px", textAlign:"center"}}>Product Not Found</div>
  }

  // Related products filter karo same type ke
  const relatedProducts = all_product.filter((item) => 
    item.type === product.type && item.id !== product.id
  ).slice(0, 7);

  return (
    <>
      <div className='productdisplay'>
        <div className="productdisplay-left">
          <img 
            className='productdisplay-main-img' 
            src={product.image} 
            alt={product.name}
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&auto=format"
            }}
          />
        </div>
        <div className="productdisplay-right">
          <h1>{product.name}</h1>
          <div className="productdisplay-right-prices">
            <div className="productdisplay-right-price-old">₹{product.old_price}</div>
            <div className="productdisplay-right-price-new">₹{product.new_price}</div>
          </div>
          <div className="productdisplay-right-description">
            {product.description || "A lightweight, comfortable outfit perfect for any occasion."}
          </div>
          <button onClick={()=>{addToCart(product.id)}}>ADD TO CART</button>
          <p className='productdisplay-right-category'><span>Category :</span> {product.category}</p>
        </div>
      </div>

      {/* Related Products Section */}
      <div className="relatedproducts">
        <h1>Similar {product.type?.toUpperCase()} Products</h1>
        <hr />
        <div className="relatedproducts-item">
          {relatedProducts.map((item) => (
            <div key={item.id} className="product-card">
              <Link to={`/product/${item.id}`}>
                <img 
                  src={item.image} 
                  alt={item.name}
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&auto=format"
                  }}
                />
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
        .productdisplay {
          display: flex;
          margin: 30px 100px;
          gap: 50px;
          align-items: flex-start;
        }
        .productdisplay-left {
          flex: 1;
        }
        .productdisplay-main-img {
          width: 100%;
          max-width: 450px;
          height: 550px;
          object-fit: cover;
          border-radius: 8px;
        }
        .productdisplay-right {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .productdisplay-right h1 {
          font-size: 28px;
          font-weight: 700;
          color: #3d3d3d;
        }
        .productdisplay-right-prices {
          display: flex;
          gap: 30px;
          font-size: 22px;
          font-weight: 700;
        }
        .productdisplay-right-price-old {
          color: #818181;
          text-decoration: line-through;
        }
        .productdisplay-right-price-new {
          color: #ff4141;
        }
        .productdisplay-right button {
          padding: 18px 40px;
          width: 200px;
          font-size: 16px;
          font-weight: 600;
          color: white;
          background: #FF4141;
          border: none;
          cursor: pointer;
          border-radius: 5px;
        }
        .productdisplay-right button:active {
          transform: scale(0.98);
        }
        
        .relatedproducts {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          padding: 60px 80px;
        }
        .relatedproducts h1 {
          color: #171717;
          font-size: 40px;
          font-weight: 600;
          margin: 0;
          text-transform: capitalize;
        }
        .relatedproducts hr {
          width: 200px;
          height: 6px;
          border-radius: 10px;
          background: #252525;
          border: none;
        }
        .relatedproducts-item {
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
        
        @media(max-width:1024px) {
          .productdisplay { margin: 30px 40px; }
          .productdisplay-main-img { height: 450px; }
          .relatedproducts-item { grid-template-columns: 1fr 1fr 1fr; }
        }
        @media(max-width:800px) {
          .productdisplay { flex-direction: column; margin: 20px; }
          .productdisplay-main-img { max-width: 100%; height: auto; }
          .relatedproducts { padding: 40px 20px; }
          .relatedproducts h1 { font-size: 30px; }
          .relatedproducts-item { grid-template-columns: 1fr 1fr; gap: 20px; }
          .product-card { width: 160px; }
          .product-card img { height: 200px; }
        }
      `}</style>
    </>
  )
}

export default Product