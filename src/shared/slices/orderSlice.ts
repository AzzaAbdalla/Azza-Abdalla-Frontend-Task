import { createSlice } from "@reduxjs/toolkit";
import { DATE, MODE, STATUS } from "../utils/interfaces";
import { orders } from "../data/orders";

const orderSlice = createSlice({
  name: "order",
  initialState: {
    themeMode: localStorage.getItem("themeMode") || MODE.LIGHT,
    orders: orders,
    searchFilter: "",
    statusFilter: STATUS.ALL,
    dateFilter: DATE.LATEST,
  },
  reducers: {
    setThemeMode: (state, action) => {
      state.themeMode = action.payload;
      localStorage.setItem("themeMode", action.payload);
    },
    setOrders: (state, action) => {
      state.orders = action.payload;
    },
    setSearchFilter: (state, action) => {
      state.searchFilter = action.payload;
    },
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
    setDateFilter: (state, action) => {
      state.dateFilter = action.payload;
    },
  },
});

export const {
  setThemeMode,
  setOrders,
  setSearchFilter,
  setStatusFilter,
  setDateFilter,
} = orderSlice.actions;
export default orderSlice.reducer;

export const selectThemeMode = (state: any) => state.order.themeMode;
export const selectOrders = (state: any) => state.order.orders;
export const selectSearchFilter = (state: any) => state.order.searchFilter;
export const selectStatusFilter = (state: any) => state.order.statusFilter;
export const selectDateFilter = (state: any) => state.order.dateFilter;
