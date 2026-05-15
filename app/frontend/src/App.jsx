import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import HomePage   from "./Pages/HomePage";
import LoginPage  from "./Pages/LoginPage";
import SignupPage from "./Pages/SignupPage";
import Product from "./Pages/Product";
import './App.css';

// import ShopNestApp from "./Pages/ShopNest";
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"       element={<Product  />} />
        <Route path="/home"       element={<HomePage  />} />
        <Route path="/login"  element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage/>} />
        <Route path="*"       element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}