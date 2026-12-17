import React from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import Deals from "./pages/Deals";
import About from "./pages/About";
import Cart from "./pages/Cart";
import ProductDetail from "./pages/ProductDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard"
import AuthProvider from "./context/AuthContext";
import {CartProvider} from "./context/CartContext"

import {BrowserRouter, Routes, Route} from 'react-router-dom';

function App() {
    return (
        <BrowserRouter>

            <AuthProvider>
                <CartProvider>

                    <Header/>

                    <main className="flex-1 bg-gray-50 min-h-screen">
                        <Routes>
                            <Route path="/" element={<Products/>}/>
                            <Route path="/categories" element={<Categories/>}/>
                            <Route path="/deals" element={<Deals/>}/>
                            <Route path="/about" element={<About/>}/>
                            <Route path="/cart" element={<Cart/>}/>
                            <Route path="/product/:id" element={<ProductDetail/>}/>
                            <Route path="/login" element={<Login/>}/>
                            <Route path="/register" element={<Register/>}/>
                            <Route path="/admin" element={<AdminDashboard/>}/>
                        </Routes>
                    </main>

                    <Footer/>

                </CartProvider>
            </AuthProvider>

        </BrowserRouter>
    );
}

export default App;
