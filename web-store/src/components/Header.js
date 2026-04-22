import React, {Component} from "react";

import CartIcon from "../images/icons/cart.png"

export default class Header extends Component {
    render() {
        return (
            <>
                <header className="sticky top-0 z-50 w-full border-b bg-white shadow-md">
                    <div className="flex h-16 items-center justify-between px-5">
                        <a href="/products" className="flex gap-2 items-center">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl
                            bg-gradient-to-br from-blue-600 to-purple-600">
                                <span className="text-2xl font-bold text-white">T</span>
                            </div>
                            <span className="font-bold text-xl">TechStore</span>
                        </a>

                        <nav className="md:flex gap-8">
                            <a href="/products" className="hover:text-blue-600">Products</a>
                            <a href="/categorias" className="hover:text-blue-600">Categories</a>
                            <a href="/deals" className="hover:text-blue-600">Deals</a>
                            <a href="/about" className="hover:text-blue-600">About</a>
                        </nav>

                        <a href="/cart" className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-700 hover:bg-gray-100 transition-colors">
                            <img src={CartIcon} alt="Cart" className="w-5 h-5"/>
                        </a>
                    </div>
                </header>
            </>
        )
    }
}