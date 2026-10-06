import React, {useState, useEffect} from "react";
import {Link, NavLink} from "react-router-dom";

import MenuIcon from "../images/icons/menu.png"
import {ShoppingCart} from "lucide-react";


const Header = () => {
    const navigation = [
        {name: "Products", href: "/"},
        {name: "Categories", href: "/categories"},
        {name: "Deals", href: "/deals"},
        {name: "About", href: "/about"},
    ];

    const [isOpen, setIsOpen] = useState(false);

    const [cartCount, setCartCount] = useState(0);

    const updateCartCount = () => {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        setCartCount(totalItems);
    };

    useEffect(() => {
        updateCartCount();

        window.addEventListener("storage", updateCartCount);

        return () => {
            window.removeEventListener("storage", updateCartCount);
        };
    }, []);

    return (
        <>
            <header className="sticky top-0 z-50 w-full border-b bg-white shadow-md">
                <div className="flex h-16 items-center justify-between px-5">
                    <Link to="/" className="flex gap-2 items-center">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl
                            bg-gradient-to-br from-blue-600 to-purple-600">
                            <span className="text-2xl font-bold text-white">T</span>
                        </div>
                        <span className="hidden md:inline-block font-bold text-xl">TechStore</span>
                    </Link>

                    <nav className="hidden md:flex gap-8">
                        {navigation.map((item) => (
                            <NavLink key={item.name} to={item.href} className={"hover:text-blue-600"}>
                                {item.name}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="flex items-center gap-4">
                        <Link to="/cart"
                              className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-700
                              hover:bg-gray-100 transition-colors">
                            <ShoppingCart className="h-5 w-5"/>
                            {cartCount > 0 ? (
                                <span
                                    className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full
                                    bg-blue-600 text-[10px] font-bold text-white shadow-sm">
                                    {cartCount}
                                </span>
                            ) : null}
                        </Link>
                        <button className="md:hidden p-2" onClick={() => setIsOpen((!isOpen))}>
                            <img src={MenuIcon} alt="Menu" className="w-5 h-5"/>
                        </button>
                    </div>
                </div>

                {isOpen && (
                    <div className="md:hidden border-t bg-white p-4 space-y-2">
                        {navigation.map((item) => (
                            <Link key={item.name} to={item.href} className="hover:text-blue-600 block py-1"
                                  onClick={() => setIsOpen(false)}>
                                {item.name}
                            </Link>
                        ))}
                    </div>
                )}
            </header>
        </>
    )
}

export default Header;