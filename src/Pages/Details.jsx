import React, { useEffect,useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { addToWishList } from "../Redux/slices/wishlistSlice";



function Details(){

  const dispatch = useDispatch()

const [productObj,setProductObj] = useState({})

const{id} = useParams()
console.log(id)

useEffect(()=>{
  getProducts()
},[])

// const {products} = useSelector((state)=>state.productReducer)

const getProducts = ()=>{
  const products = localStorage.getItem("products")
  const prod = JSON.parse(products).find(item=>item.id==id)
  console.log(prod)
  setProductObj(prod)
}


  return(
    <>
      <section className ="py-5">
            <div className ="container px-4 px-lg-5 my-5">
              
                <div className ="row gx-4 gx-lg-5 align-items-center">
                    <div className ="col-md-6"><img className ="card-img-top mb-5 mb-md-0" src={productObj.thumbnail} alt="..." /></div>
                    <div className ="col-md-6">
                   
                        <div className ="small mb-1">ID : {productObj?.id}</div>
                        <h1 className ="display-5 fw-bolder">{productObj?.title}</h1>
                        <div className ="fs-5 mb-5">
                            <span className ="text-decoration-line-through">$45.00</span>
                            <span>{productObj?.price}</span>
                            <h2>{productObj?.category}</h2>
                            <h2>{productObj?.brand}</h2>
                        </div>
                        <p className ="lead">{productObj.description}</p>
                        <div className ="d-flex justify-content-between">
                          <button className="btn" onClick={()=>{dispatch(addToWishList(productObj))}}>
                            <i class="fa-solid fa-heart-circle-plus fa-2xl" style={{color:"#fc0317"}}></i>
                          </button>
                          <button className="btn">
                            <i className ="fa-solid fa-cart-shopping text-success fa-2xl"></i>
                          </button> 
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}

export default Details