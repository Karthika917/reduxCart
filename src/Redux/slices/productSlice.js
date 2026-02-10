import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProductThunk = createAsyncThunk("products/fetchProductThunk",async()=>{
    const response = await axios.get("https://dummyjson.com/products")
    localStorage.setItem("products",JSON.stringify(response.data.products))
    return response.data
})

const productSlice = createSlice({
    name : "products",
    initialState : {
        products : [],
        pending : false,
        error : "",
        products2 : [],
        currentPage : 1

    },
    reducers : {
       searchProducts : (state,payload)=>{
        // console.log(payload.payload)
        if(payload.payload != ""){
            state.products = state.products2.filter(item=>item.title.toLowerCase().includes(payload.payload.toLowerCase()))
        }
        else{
            state.products= state.products2
        }

       },
    nextPage : (state)=>{
        state.currentPage++
    },
    prevPage : (state)=>{
        state.currentPage--
    }
    },

    extraReducers:(builder)=>{
      builder.addCase(fetchProductThunk.pending,(state,action)=>{
        state.pending=true
        state.products=[]
        state.error = ""

    })
      
        builder.addCase(fetchProductThunk.fulfilled,(state,action)=>{
            state.pending = false
            state.products = action.payload.products,
            state.products2 = action.payload.products
            state.error = ""
      })
        
            builder.addCase(fetchProductThunk.rejected,(state,action)=>{
             state.pending=false
             state.products=[]
             state.error="Something Went Wrong"
        })
        }
      }

)

export default productSlice.reducer
export const {searchProducts,nextPage,prevPage} = productSlice.actions