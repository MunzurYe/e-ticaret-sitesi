import "./App.css";
import "react-icons";
import PageContainer from "./container/PageContainer";
import Header from "./components/Header";
import Loading from "./components/Loading";
import RouterConfig from "./config/RouterConfig";
import Drawer from "@mui/material/Drawer";
import { useDispatch, useSelector } from "react-redux";
import { FaTrashAlt } from "react-icons/fa";
import { calculateBasket, setDrawer } from "./Redux/slices/basketSlice";
import { useEffect } from "react";


function App() {
  const { products, drawer,totalAmount} = useSelector((store) => store.basket);
const dispatch=useDispatch()


useEffect(() => {
  
dispatch(calculateBasket())

}, [])




  return (
    <div >
      <PageContainer>
        <Loading />
        <Header />
        <RouterConfig />
        <Drawer anchor="right" open={drawer} onClose={()=>dispatch(setDrawer())}>
          {products &&
            products.map((product) => {
              return (
                <div key={product.id} >
                  <hr />
                  <div
                    className="flex-row"
                    style={{ width: "100%", padding: "10px" }}
                  >
                    <img
                      src={product.image}
                      style={{ border: "1px solid", borderRadius: "10px" }}
                      width={50}
                      height={50}
                      alt=""
                    />
                    <p style={{ width: "200px", margin: "0px 5px" }}>
                      {product.title}({product.count})
                    </p>
                    <p className="price-menü">{product.price} ₺</p>
                    <button className="product-remove">
                      <FaTrashAlt />
                    </button>
                  </div>
                  <hr />
                  
                
                </div>
              );
            })}
              <div>
         TOPLAM TUTAR : {totalAmount} ₺
            </div>
            
            
        </Drawer>
      </PageContainer>
    </div>
  );
}

export default App;
