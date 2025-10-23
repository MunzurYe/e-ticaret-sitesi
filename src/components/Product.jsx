import React from 'react'
import "../css/product.css"
import {useNavigate} from "react-router-dom"



function Product({product}) {
    
    const {id,price,image,title}=product

    const navigate = useNavigate();
    
  return (
    <div className='card' >
      <img  src={image}  alt={title} className='image' />
      <hr style={{width:"100%" ,height:"1px", backgroundColor:"black"}} />
      <div>
        <p style={{height:"70px" }} >{title}</p>
        <h4  >{price} ₺</h4>
      </div>
      <div >
        <button onClick={()=>navigate("/product-details/"+id)}  className='detail-button' >Detayına Git</button>
      </div>
    </div>
  )
}

export default Product
