import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
    const { isAuthenticated } = useAuth();

    const [items, setItems] = useState([]);
    const [subtotal, setSubtotal] = useState(0);
    const [discountAmount, setDiscountAmount] = useState(0);
    const [totalPrice, setTotalPrice] = useState(0);
    const [appliedPromo, setAppliedPromo] = useState('');
    const [loading, setLoading] = useState(false);
    const [promoError, setPromoError] = useState('');

    const recalculateTotals = useCallback((cartItems, promoCode = '') => {
        const sub = cartItems.reduce((sum, item) => {
            const price = Number(item.product?.price ?? item.price ?? 0);
            return sum + price * Number(item.quantity ?? 1);
        }, 0);

        setSubtotal(sub);
        if (!promoCode) {
            setDiscountAmount(0);
            setTotalPrice(sub);
        }
    }, []);

    const fetchCart = useCallback(async () => {
        if (!isAuthenticated) {
            setItems([]);
            setSubtotal(0);
            setDiscountAmount(0);
            setTotalPrice(0);
            setAppliedPromo('');
            return;
        }

        setLoading(true);
        try {
            const { data } = await api.get('/cart');
            const cartItems = Array.isArray(data.items)
                ? data.items
                : Array.isArray(data.cart?.items)
                    ? data.cart.items
                    : [];

            setItems(cartItems);
            setAppliedPromo('');
            setDiscountAmount(0);

            if (typeof data.subtotal === 'number') {
                setSubtotal(data.subtotal);
                setTotalPrice(data.subtotal);
            } else {
                recalculateTotals(cartItems, '');
            }
        } catch (err) {
            console.error('Fetch cart error:', err);
        } finally {
            setLoading(false);
        }
    }, [isAuthenticated, recalculateTotals]);

    useEffect(() => {
        fetchCart();
    }, [fetchCart]);

    const addItem = useCallback(
        async (productId, quantity = 1) => {
            setLoading(true);
            try {
                await api.post('/cart/items', { productId, quantity });
                await fetchCart();
                return { ok: true };
            } catch (err) {
                return {
                    ok: false,
                    message: err.response?.data?.message || 'Не удалось добавить товар в корзину.',
                };
            } finally {
                setLoading(false);
            }
        },
        [fetchCart]
    );

    const updateItemQuantity = useCallback(
        async (itemId, quantity) => {
            setLoading(true);
            try {
                if (quantity <= 0) {
                    await api.delete(`/cart/items/${itemId}`);
                } else {
                    await api.patch(`/cart/items/${itemId}`, { quantity });
                }
                await fetchCart();
            } catch (err) {
                console.error('Update cart item error:', err);
            } finally {
                setLoading(false);
            }
        },
        [fetchCart]
    );

    const removeItem = useCallback(
        async (itemId) => {
            setLoading(true);
            try {
                await api.delete(`/cart/items/${itemId}`);
                await fetchCart();
            } catch (err) {
                console.error('Remove cart item error:', err);
            } finally {
                setLoading(false);
            }
        },
        [fetchCart]
    );

    const applyPromo = useCallback(async (code) => {
        setPromoError('');
        const trimmed = code.trim().toUpperCase();
        if (!trimmed) {
            setPromoError('Введите промокод.');
            return { ok: false };
        }

        setLoading(true);
        try {
            const { data } = await api.post('/cart/apply-promo', { code: trimmed });
            setAppliedPromo(trimmed);
            if (typeof data.subtotal === 'number') setSubtotal(data.subtotal);
            if (typeof data.discountAmount === 'number') setDiscountAmount(data.discountAmount);
            if (typeof data.totalPrice === 'number') setTotalPrice(data.totalPrice);
            return { ok: true, data };
        } catch (err) {
            const msg = err.response?.data?.message || 'Промокод недействителен или неактивен.';
            setPromoError(msg);
            return { ok: false, message: msg };
        } finally {
            setLoading(false);
        }
    }, []);

    const value = {
        items,
        subtotal,
        discountAmount,
        totalPrice,
        appliedPromo,
        promoError,
        loading,
        fetchCart,
        addItem,
        updateItemQuantity,
        removeItem,
        applyPromo,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
    const ctx = useContext(CartContext);
    if (!ctx) {
        throw new Error('useCart должен использоваться внутри CartProvider');
    }
    return ctx;
};