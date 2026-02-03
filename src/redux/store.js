import { configureStore } from "@reduxjs/toolkit";
import businessSettingReducer from "./slice/businessSlice";
import menuReducer from "./slice/menuSlice";
import cartReducer from "./slice/cartSlice";

const store = configureStore({
  reducer: { 
    businessSetting: businessSettingReducer,
    menu: menuReducer,
    cart: cartReducer
  }
});

export default store;