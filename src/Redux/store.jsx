import { configureStore } from '@reduxjs/toolkit'
import  productReducer from '../Redux/slices/productSlice'
import  appSlice  from '../Redux/slices/appSlice'
import basketReducer from './slices/basketSlice'

export const store = configureStore({
  reducer: {
    app:appSlice,
    product:productReducer,
    basket:basketReducer
  },
})