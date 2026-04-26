import React, { useState } from 'react';
import { ShoppingCart, Plus, Minus } from 'lucide-react';

const AddToCartSection = ({ product }) => {
    const [quantity, setQuantity] = useState(1);

    const handleIncrement = () => setQuantity(prev => prev + 1);
    const handleDecrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

    const addToCart = () => {
        const existingCart = JSON.parse(localStorage.getItem('cart')) || [];

        const existingProductIndex = existingCart.findIndex(item => item.id === product.id);

        if (existingProductIndex !== -1) {
            existingCart[existingProductIndex].quantity += quantity;
        } else {
            existingCart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity
            });
        }

        localStorage.setItem('cart', JSON.stringify(existingCart));

        // Опционально: можно вызвать событие, чтобы Header обновил цифру на корзине
        window.dispatchEvent(new Event('storage'));
    };

    return (
        <div className="space-y-6">
            <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">Quantity</label>
                <div className="flex items-center gap-3">
                    <button
                        onClick={handleDecrement}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors active:scale-95"
                    >
                        <Minus size={16} />
                    </button>

                    <span className="w-12 text-center font-semibold text-lg">{quantity}</span>

                    <button
                        onClick={handleIncrement}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors active:scale-95"
                    >
                        <Plus size={16} />
                    </button>
                </div>
            </div>

            <button
                onClick={addToCart}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-8 py-4 font-semibold text-white hover:bg-blue-700 transition-all active:scale-[0.98]"
            >
                <ShoppingCart className="h-5 w-5" />
                Add to Cart
            </button>
        </div>
    );
};

export default AddToCartSection;