import React, { useState } from "react";
import header from "../image/images-Photoroom.png";
import "../css/header.css";
import { BsFillBasket2Fill } from "react-icons/bs";
import { IoSunny } from "react-icons/io5";
import { FaMoon } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import Badge from "@mui/material/Badge";
import { useDispatch, useSelector } from "react-redux";
import { setDrawer } from "../Redux/slices/basketSlice";

function Header() {
  const [bgColor, setbgColor] = useState(false);
  const dispatch =useDispatch();

  const navigate = useNavigate();

  const { products } = useSelector((store) => store.basket);

  const change = () => {
    const root = document.getElementById("root");

    setbgColor(!bgColor);

    if (bgColor) {
      root.style.backgroundColor = "#ECF0F2";
      root.style.color = "black";
    } else {
      root.style.backgroundColor = "#423837";
      root.style.color = "white";
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div className="flex-row">
        <img
          className="logo"
          src={header}
          onClick={() => navigate("/")}
          alt=""
        />
        <p className="logo-text">MUNZUR A.Ş</p>
      </div>

      <div className="flex-row">
        <input className="search-input" type="text" placeholder="Serch" />
        <div>
          {bgColor ? (
            <FaMoon className="icons" onClick={change} />
          ) : (
            <IoSunny className="icons" onClick={change} />
          )}
          <Badge  onClick={()=> dispatch(setDrawer()) } badgeContent={products.length} color="secondary">
            <BsFillBasket2Fill
              style={{ marginLeft: "8px" }}
              className="icons-basket"
            />
          </Badge>
        </div>
        
        
      </div>
    </div>
  );
}

export default Header;
