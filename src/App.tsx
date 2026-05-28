import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'

// Import các Component dùng chung (Layout)
import Header from './components/Header'
import Footer from './components/Footer'

// Import các Trang (Pages)
import Homepage from './pages/Homepage'
import Login from './pages/Login'
import Register from './pages/Register'
import Productlist from './pages/Productlist'

function App() {
  return (
    <BrowserRouter>
      {/* Thanh Header luôn xuất hiện ở đầu tất cả các trang */}
      <Header /> 

      {/* Khu vực thay đổi nội dung tùy theo đường dẫn URL */}
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/products" element={<Productlist />} />
      </Routes>

      {/* Thanh Footer luôn xuất hiện ở cuối tất cả các trang */}
      <Footer />
    </BrowserRouter>
  )
}

export default App