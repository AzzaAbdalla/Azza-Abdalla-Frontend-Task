import { configureStore } from "@reduxjs/toolkit";
import orderSlice from "./shared/slices/orderSlice";

export const store = configureStore({
  reducer: {
    order: orderSlice,
  },
});
