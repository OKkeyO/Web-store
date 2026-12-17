import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Plus, Minus, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const AddToCartSection = ({ product }) => {
    const [quantity, setQuantity] = useState(1);
    const [submitting, setSubmitting] = useState(false);
    const [addedSuccess, setAddedSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const { isAuthenticated } = useAuth();
    const { addItem } = useCart();
    const navigate = useNavigate();

    const maxStock =
        typeof product?.stock_quantity === 'number' && product.stock_quantity > 0
            ? product.stock_quantity
            : null;

    const handleIncrement = () => {
        setErrorMessage('');
        setQuantity((prev) => (maxStock ? Math.min(maxStock, prev + 1) : prev + 1));
    };

    const handleDecrement = () => {
        setErrorMessage('');
        setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
    };

    const handleAddToCart = async () => {
        setErrorMessage('');
        setAddedSuccess(false);

        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        if (!product?.id) {
            setErrorMessage('Product information is missing.');
            return;
        }

        setSubmitting(true);
        const result = await addItem(product.id, quantity);
        setSubmitting(false);

        if (!result.ok) {
            setErrorMessage(result.message || 'Could not add item to cart.');
            return;
        }

        setAddedSuccess(true);
        setTimeout(() => {
            setAddedSuccess(false);
        }, 2000);
    };

    return (
        <div className="space-y-6">
            <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Quantity
                </label>
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={handleDecrement}
                        disabled={submitting || quantity <= 1}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Minus size={16} />
                    </button>

                    <span className="w-12 text-center font-semibold text-lg">
                        {quantity}
                    </span>

                    <button
                        type="button"
                        onClick={handleIncrement}
                        disabled={submitting || (maxStock !== null && quantity >= maxStock)}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Plus size={16} />
                    </button>
                </div>
            </div>

            {errorMessage && (
                <p className="text-sm font-medium text-red-600">{errorMessage}</p>
            )}

            <button
                type="button"
                onClick={handleAddToCart}
                disabled={submitting || (maxStock !== null && maxStock === 0)}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-8 py-4 font-semibold text-white hover:bg-blue-700 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {addedSuccess ? (
                    <>
                        <Check className="h-5 w-5" />
                        Added to Cart
                    </>
                ) : (
                    <>
                        <ShoppingCart className="h-5 w-5" />
                        {maxStock === 0
                            ? 'Out of Stock'
                            : submitting
                                ? 'Adding...'
                                : 'Add to Cart'}
                    </>
                )}
            </button>
        </div>
    );
};

export default AddToCartSection;