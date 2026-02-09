import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { removeFromWishList } from "../Redux/slices/wishlistSlice";

function Wishlist(){

    const dispatch = useDispatch()

    const wishlist = useSelector(state=>state. wishlistReducer)

  return(
    <>
     <section className ="py-5">
      <h2 className="ms-2">Wishlist</h2>
            <div className ="container px-4 px-lg-5 mt-5">

                {
                    wishlist?.length > 0?
        
                    <div className ="row gx-4 gx-lg-5 row-cols-2 row-cols-md-3 row-cols-xl-4 justify-content-center">
                        {
                            wishlist.map(item=>(
                               <div className ="col mb-5">
                        <div className ="card h-100">
                            <Link to={'/details/1'}>
                            <img className ="card-img-top" src={item.thumbnail} alt="..." />
                            </Link>
                            <div className ="card-body p-4">
                                <div className ="text-center">
                                    <h5 className ="fw-bolder">{item.title}</h5>
                                    {item.price}
                                </div>
                            </div>
                            <div className ="card-footer p-4 pt-0 border-top-0 bg-transparent d-flex justify-content-center gap-5">
                                <button className="btn" onClick={()=>{dispatch(removeFromWishList(item.id))}}>
                                  <i className="fa-solid fa-heart-circle-xmark text-danger"></i>
                                </button>
                                <button className="btn" >
                                    <i className ="fa-solid fa-cart-shopping text-success"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                            ))
                        }
                    
                </div>
                :
                <h2>No Item found</h2>
    }
                </div>
                </section>
    </>
  )
}


export default Wishlist