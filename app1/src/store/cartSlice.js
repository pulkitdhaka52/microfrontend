import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      state.products.push(action.payload.product); // ✅ Immer allows mutation
    },
    removeFromCart: (state, action) => {
      state.products = state.products.filter(
        (item) => item !== action.payload.productId
      );
    },
    reset: () => initialState, // ✅ return fresh state
  },
});

// ✅ Export actions correctly
export const { addToCart, removeFromCart, reset } = cartSlice.actions;

// ✅ Export reducer as default
export default cartSlice.reducer;
