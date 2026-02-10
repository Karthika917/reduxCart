import React from "react";
import { useSelector } from "react-redux";
import { removeFromCart } from "../Redux/slices/cartSlice";
import { useDispatch } from "react-redux";
import { incrementQuantity } from "../Redux/slices/cartSlice";
import { decrementQuantity } from "../Redux/slices/cartSlice";
import { checkout } from "../Redux/slices/cartSlice";

function Cart(){

  const dispatch = useDispatch()

  const cart = useSelector(state=>state.cartReducer)

  return(
    <>
     <div className="container-fluid">
      <h2 className="mb-3">Cart Summery</h2>
      <div className="row">
        <div className="col-sm-12 col-md-8">
          {
            cart?.length>0?
            <table className="table table-bordered shadow">
            <thead>
            <tr>
              <th>ID</th>
              <th>Product Title</th>
              <th>Image</th>
              <th>Unit Price</th>
              <th>Quantity</th>
              <th>Total Price</th>
              <th></th>
            </tr>
            </thead>
            <tbody>
              {
                cart?.map(item=>(
                <tr>
                
                <td>{item.id}</td>
                <td>{item.title}</td>
                <td>
                  <img src={item.thumbnail} alt="" className="img-fluid"  />
                </td>
                <td>{item.price}</td>
                <td>
                  <button className="btn" onClick={()=>{dispatch(incrementQuantity(item.id))}}>+</button>
                  <input type="text" className="form-control form-inline" value={item.quantity} />
                  <button className="btn" onClick={()=>{dispatch(decrementQuantity(item.id))}}>-</button>
                </td>
                <td>{item.price * item.quantity}</td>
                <td>
                  <button className="btn">
                    <i className="fa-solid fa-trash text-danger fa-lg" onClick={()=>{dispatch(removeFromCart(item.id))}}></i>
                  </button>
                </td>
              </tr>
                  ))
                }
           
            </tbody>
          </table>
          
          :
          
             <h2 className="text-center text-danger">No products added to cart yet!</h2>
}
         
        </div>
        <div className="col-sm-12 col-md-4"> 
           {/* cart total */}
           <div className="p-2 border border-3 shadow">
            <h4>Total Products : <span className="text-primary">{cart?.length}</span></h4>
            <h4>Total Price : <span className="text-success">
            {
              cart?.reduce((prev,item)=>prev+(item.quantity*item.price),0)
            }
            </span></h4>
            <div className="d-grid">
              <button className="btn btn-success" onClick={()=>{dispatch(checkout())}}>CHECKOUT</button>
            </div>
           </div>
        </div>
      </div>
     </div>
    </>
  )
}

export default Cart