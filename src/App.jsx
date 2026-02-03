import { BrowserRouter, Route, Routes } from "react-router-dom";
import LandingPage from "./pages/customer/LandingPage";
import MenuPage from "./pages/customer/MenuPage";
import CartPage from "./pages/customer/CartPage";
import CheckoutPage from "./pages/customer/CheckoutPage";
import OrderStatusPage from "./pages/customer/OrderStatusPage";
import MenuManagementPage from "./pages/admin/MenuManagementPage";
import OrderManagementPage from "./pages/admin/OrderManagementPage";
import BusinessSettingPage from "./pages/admin/BusinessSettingPage";
import AdminDashboardLayout from "./layouts/AdminDashboardLayout";
import LoginPage from "./pages/admin/LoginPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index path="/" element={<LandingPage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/cart" element={<CartPage/>}/>
        <Route path="/checkout" element={<CheckoutPage/>}/>
        <Route path="/order-status" element={<OrderStatusPage/>} />

        <Route path="/admin" element={<AdminDashboardLayout/>}>
          <Route index path="/admin/orders" element={<OrderManagementPage/>}/>
          <Route path="/admin/login" element={<LoginPage/>}/>
          <Route path="/admin/menu" element={<MenuManagementPage/>}/>
          <Route path="/admin/settings" element={<BusinessSettingPage/>}/>
        </Route>
        
      </Routes>
    </BrowserRouter>
  );
}