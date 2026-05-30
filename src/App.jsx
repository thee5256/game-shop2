// src/App.jsx
import React, { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

// ===== Front Store Pages =====
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Orders from "./pages/Orders";
import PaymentPage from "./pages/PaymentPage";
import GameAccountsPage from "./pages/GameAccountsPage";
import AccountDetail from "./pages/AccountDetail";
import HowToOrder from "./pages/HowToOrder";
import Contact from "./pages/Contact";

// ===== Admin Pages =====
import Admin from "./admin/Admin";
import Products from "./admin/Products";
import AdminOrders from "./admin/Orders";
import Codes from "./admin/Codes";
import Users from "./admin/Users";
import Settings from "./admin/Settings";
import AddAccount from "./admin/AddAccount";
import ManageGames from "./admin/ManageGames";


// ===== Scroll Reset =====
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>

      {/* รีเซ็ต Scroll ทุกครั้งที่เปลี่ยนหน้า */}
      <ScrollToTop />

      <Routes>

        {/* =========================
            Front Store Routes
        ========================== */}
        <Route path="/" element={<Home />} />
        <Route path="/product/:game/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/game-accounts" element={<GameAccountsPage />} />
        <Route path="/account/:id" element={<AccountDetail />} />
        <Route path="/how-to-order" element={<HowToOrder />} />
        <Route path="/contact" element={<Contact />} />

        {/* =========================
            Admin Routes
        ========================== */}
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/products" element={<Products />} />
        <Route path="/admin/orders" element={<AdminOrders />} />
        <Route path="/admin/codes" element={<Codes />} />
        <Route path="/admin/users" element={<Users />} />
        <Route path="/admin/settings" element={<Settings />} />
        <Route path="/admin/add-account" element={<AddAccount />} />
        <Route path="/admin/manage-games" element={<ManageGames />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;