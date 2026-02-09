import React from "react";
import {Link} from 'react-router-dom'
import Wishlist from "../Pages/Wishlist";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { searchProducts } from "../Redux/slices/productSlice";

function Header(){

const wishlist = useSelector(state=>state.wishlistReducer)
const cart = useSelector(state=>state.cartReducer)
const dispatch = useDispatch()

  return(
    <>
    <nav className ="navbar navbar-expand-lg navbar-light bg-light">
            <div className ="container px-4 px-lg-5">
                <Link to={'/'} className ="navbar-brand">ReduxCart</Link>
                <button className ="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation"><span className ="navbar-toggler-icon"></span></button>
                <div className ="collapse navbar-collapse" id="navbarSupportedContent">
                   <div className="me-auto ms-5">
                    <input type="search" className="form-control" placeholder="Enter the keyword to search" onChange={(e)=>{dispatch(searchProducts(e.target.value))}} />
                   </div>
                    <div className ="d-flex gap-3">
                        <Link to={'/wishlist'} className ="btn btn-outline-dark" >
                            <i class="fa-solid fa-heart" style={{color:'#df1111'}}></i>
                            Wishlist
                            <span className ="badge bg-dark text-white ms-1 rounded-pill">{wishlist?.length}</span>
                        </Link>
                         <Link to={'/cart'} className ="btn btn-outline-dark">
                         <i class="fa-solid fa-cart-arrow-down" style={{color:"#6e0e81"}}></i>
                            Cart
                            <span className ="badge bg-dark text-white ms-1 rounded-pill">{cart?.length}</span>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    </>
  )
}

export default Header