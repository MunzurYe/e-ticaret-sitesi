import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { setSelectedProduct } from "../Redux/slices/productSlice";
import "../css/details.css";
import { CiCirclePlus } from "react-icons/ci";
import { CiCircleMinus } from "react-icons/ci";
import { addToBasket } from "../Redux/slices/basketSlice";



function ProductDetails() {
  const { id } = useParams();
  const { products, selectedProduct } = useSelector((store) => store.product);
  const { price, image, title, description } = selectedProduct;
  const[count,setCount]=useState(0)

  const dispatch = useDispatch();

  const  addBasket=()=>{
    const payload = {
        id,
        price,
        image,
        title,
        description,
        count
    }
    dispatch(addToBasket(payload))
  }


  useEffect(() => {
    getProductById();
  }, []);

  const getProductById = () => {
    products &&
      products.map((product) => {
        if (product.id == id) {
          dispatch(setSelectedProduct(product));
        }
      });
  };

  return (
    <div className="product-details">
      <div>
        <img src={image} alt="" />
      </div>
      <div className="product-text">
        <h2>{title}</h2>
        <h3>{description}</h3>
        <h1>{price} ₺</h1>
        <div
          style={{
            display: "flex",
            alignItems: "center",
          }}
        >
          <CiCircleMinus className="pm-icon" onClick={()=>setCount(count-1) } /> <span>{count} </span>
          <CiCirclePlus className="pm-icon" onClick={()=>setCount(count+1) } />
        </div>
        <div
          style={{ width: "150px", display: "flex", justifyContent: "center" }}
        >
          <button onClick={addBasket} className="add-button" >Sepete Ekle</button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
