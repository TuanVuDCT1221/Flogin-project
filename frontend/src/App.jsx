import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Login from './components/Login';
import ProductList from './components/ProductList';

function App() {
  const token = localStorage.getItem('token');

  return (
    <>
      {/* <Header /> */}
      <Routes>
        {/* Trang đăng nhập */}
        <Route path="/login" element={<Login />} />

        {/* Trang sản phẩm, chỉ vào được khi đã có token */}
        <Route
          path="/products"
          element={token ? <ProductList /> : <Navigate to="/login" />}
        />

        {/* Redirect tất cả route không hợp lệ */}
        <Route
          path="*"
          element={<Navigate to={token ? "/products" : "/login"} />}
        />
      </Routes>
    </>
  );
}

export default App;
