import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, Truck, MapPin } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { normalizeProduct } from "../utils/productAdapter";

const Cart = () => {
    const { isAuthenticated } = useAuth();
    const {
        items,
        subtotal,
        discountAmount,
        totalPrice,
        appliedPromo,
        promoError,
        loading,
        updateItemQuantity,
        removeItem,
        applyPromo,
    } = useCart();

    const [promoCode, setPromoCode] = useState("");

    const isApplied = Boolean(appliedPromo);

    const handleApplyPromo = async (e) => {
        e.preventDefault();
        await applyPromo(promoCode);
    };

    if (!isAuthenticated) {
        return (
            <div className="container mx-auto px-4 lg:px-8 py-16">
                <div className="mx-auto max-w-lg rounded-lg border border-gray-200 bg-white p-8 text-center shadow-sm">
                    <h1 className="mb-4 text-2xl font-semibold">
                        Sign in to view your cart
                    </h1>
                    <p className="mb-8 text-gray-600">
                        Please log in to manage your shopping cart and apply promo codes.
                    </p>
                    <Link
                        to="/login"
                        className="inline-block rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700 transition-colors"
                    >
                        Log In
                    </Link>
                </div>
            </div>
        );
    }

    if (loading && items.length === 0) {
        return (
            <div className="container mx-auto px-4 lg:px-8 py-16 text-center text-gray-500">
                Loading your cart...
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 lg:px-8 py-16">
                <div className="text-center">
                    <h1 className="mb-4 text-2xl font-semibold">
                        Your Cart is Empty
                    </h1>
                    <p className="mb-8 text-gray-600">
                        Add some amazing products to get started!
                    </p>
                    <Link
                        to="/"
                        className="inline-block rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700 transition-colors"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    const taxRate = 0.08;
    const tax = subtotal * taxRate;
    const finalTotal =
        discountAmount > 0 ? totalPrice + tax : subtotal + tax;

    return (
        <div className="container mx-auto px-4 lg:px-8 py-8">
            <h1 className="mb-8 text-xl font-semibold">Shopping Cart</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                    {items.map((item, idx) => {
                        const rawProduct = item.product || item;
                        const product = normalizeProduct(rawProduct, idx);
                        const productId = item.product?.id ?? item.productId ?? item.id;
                        const image = product.images[0];

                        return (
                            <div
                                key={item.id}
                                className="flex flex-col sm:flex-row gap-4 rounded-lg border border-gray-200 bg-white p-4 sm:p-6 shadow-sm"
                            >
                                <div className="w-full sm:w-32 h-32 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
                                    <img
                                        src={image}
                                        alt={product.name}
                                        className="h-full w-full object-cover"
                                    />
                                </div>

                                <div className="flex flex-1 flex-col justify-between">
                                    <div>
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <Link
                                                    to={`/product/${productId}`}
                                                    className="font-semibold hover:text-blue-600 transition-colors text-lg"
                                                >
                                                    {product.name}
                                                </Link>
                                                <p className="mt-1 text-sm text-gray-500">
                                                    {product.category || "Electronics"}
                                                </p>
                                            </div>
                                            <button
                                                type="button"
                                                disabled={loading}
                                                onClick={() => removeItem(item.id)}
                                                className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 hover:bg-red-50 hover:text-red-600 transition-colors disabled:opacity-50"
                                                aria-label="Remove item"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between mt-4">
                                        <div className="flex items-center gap-3">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    updateItemQuantity(item.id, item.quantity - 1)
                                                }
                                                disabled={loading || item.quantity <= 1}
                                                className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                                aria-label="Decrease quantity"
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="w-8 text-center font-semibold">
                                                {item.quantity}
                                            </span>
                                            <button
                                                type="button"
                                                disabled={loading}
                                                onClick={() =>
                                                    updateItemQuantity(item.id, item.quantity + 1)
                                                }
                                                className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors disabled:opacity-50"
                                                aria-label="Increase quantity"
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-lg text-blue-600">
                                                ${(product.cost * item.quantity).toFixed(2)}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                ${product.cost.toFixed(2)} each
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="lg:col-span-1">
                    <div className="sticky top-24 space-y-4">
                        <div className="rounded-lg border border-gray-200 bg-white p-6">
                            <h2 className="text-lg font-bold mb-4">Order Summary</h2>

                            <div className="space-y-3 mb-6">
                                <div className="flex items-center justify-between text-sm text-gray-600">
                                    <span>Subtotal</span>
                                    <span className="font-semibold text-gray-900">
                                        ${subtotal.toFixed(2)}
                                    </span>
                                </div>

                                {isApplied && discountAmount > 0 && (
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-green-600">
                                            Discount ({appliedPromo})
                                        </span>
                                        <span className="font-semibold text-green-600">
                                            -${discountAmount.toFixed(2)}
                                        </span>
                                    </div>
                                )}

                                <div className="flex items-center justify-between text-sm text-gray-600">
                                    <span>Tax (8%)</span>
                                    <span className="font-semibold text-gray-900">
                                        ${tax.toFixed(2)}
                                    </span>
                                </div>

                                <div className="border-t pt-3 flex items-center justify-between">
                                    <span className="font-bold">Total</span>
                                    <span className="font-bold text-xl text-blue-600">
                                        ${finalTotal.toFixed(2)}
                                    </span>
                                </div>
                            </div>

                            <form onSubmit={handleApplyPromo} className="mb-6">
                                <label
                                    htmlFor="promo-code-input"
                                    className="mb-2 block text-sm font-semibold"
                                >
                                    Promo Code
                                </label>
                                <div className="flex gap-2">
                                    <input
                                        id="promo-code-input"
                                        type="text"
                                        placeholder="Enter code"
                                        disabled={isApplied || loading}
                                        className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 disabled:bg-gray-50 disabled:text-gray-500"
                                        value={promoCode}
                                        onChange={(e) => setPromoCode(e.target.value)}
                                    />
                                    <button
                                        type="submit"
                                        disabled={isApplied || loading || !promoCode.trim()}
                                        className="rounded-lg bg-gray-800 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        Apply
                                    </button>
                                </div>

                                {promoError && (
                                    <p className="mt-2 text-xs text-red-600 font-medium">
                                        {promoError}
                                    </p>
                                )}
                                {isApplied && !promoError && (
                                    <p className="mt-2 text-xs text-green-600 font-medium">
                                        Promo code {appliedPromo} applied successfully!
                                    </p>
                                )}
                                {!isApplied && !promoError && (
                                    <p className="mt-2 text-xs text-gray-500 italic">
                                        Try "SAVE10" for 10% off
                                    </p>
                                )}
                            </form>

                            <button
                                type="button"
                                className="w-full rounded-lg bg-blue-600 px-6 py-4 font-semibold text-white hover:bg-blue-700 transition-colors"
                            >
                                Proceed to Checkout
                            </button>
                        </div>

                        <div className="rounded-lg border border-gray-200 bg-white p-6">
                            <h3 className="mb-4 flex items-center gap-2 font-semibold">
                                <Truck className="h-5 w-5 text-blue-600" />
                                Shipping Information
                            </h3>
                            <div className="space-y-3 text-sm">
                                <div className="flex items-start gap-2 text-gray-600">
                                    <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
                                    <div>
                                        <p className="font-medium text-gray-900">Delivery Address</p>
                                        <p>123 Tech Street</p>
                                        <p>San Francisco, CA 94105</p>
                                    </div>
                                </div>
                                <div className="border-t pt-3">
                                    <p className="font-medium text-gray-900">Estimated Delivery</p>
                                    <p className="text-gray-600">3-5 business days</p>
                                    <p className="text-green-600 font-medium mt-1">
                                        Free shipping on orders over $50
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;