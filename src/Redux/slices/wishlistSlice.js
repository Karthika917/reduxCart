import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
    name:"wishlist",
    initialState:[],
    reducers:{
        addToWishList : (state,payload)=>{
        if(state.find(item=>item.id==payload.payload.id)){
         alert("Product already added to wishlist")
        }
        else{
           state.push(payload.payload)
        }
           
        },
        removeFromWishList : (state,payload)=>{
            console.log("remove")
        return state = state.filter(item=>item.id!=payload.payload)
        }
    }
})

export default wishlistSlice.reducer
export const {addToWishList,removeFromWishList} = wishlistSlice.actions