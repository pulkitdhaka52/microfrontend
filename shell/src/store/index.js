import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "app1/cartSlice"; // exposed from app1

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});
