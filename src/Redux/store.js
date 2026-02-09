import { configureStore } from "@reduxjs/toolkit";
import productSliceReducer from '../Redux/slices/productSlice'
import wishlistSliceReducer from '../Redux/slices/wishlistSlice'
import cartSliceReducer from '../Redux/slices/cartSlice'

const store = configureStore({
    reducer : {
      productReducer : productSliceReducer,
      wishlistReducer : wishlistSliceReducer,
      cartReducer : cartSliceReducer

    }
})

export default store