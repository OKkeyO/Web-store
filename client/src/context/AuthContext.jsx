import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        try {
            const savedUser = localStorage.getItem('user');
            return savedUser ? JSON.parse(savedUser) : null;
        } catch {
            return null;
        }
    });

    const [token, setToken] = useState(() => localStorage.getItem('token') || null);
    const [loading, setLoading] = useState(true);
    const [authLoading, setAuthLoading] = useState(false);

    useEffect(() => {
        setLoading(false);
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
    }, []);

    useEffect(() => {
        const handleUnauthorized = () => logout();
        window.addEventListener('auth:unauthorized', handleUnauthorized);
        return () => window.removeEventListener('auth:unauthorized', handleUnauthorized);
    }, [logout]);

    const login = useCallback(async (email, password) => {
        setAuthLoading(true);
        try {
            const { data } = await api.post('/auth/login', { email, password });
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            setToken(data.token);
            setUser(data.user);
            return { ok: true, user: data.user };
        } catch (error) {
            const message =
                error.response?.data?.message || 'Ошибка входа. Проверьте email и пароль.';
            return { ok: false, message, errors: error.response?.data?.errors };
        } finally {
            setAuthLoading(false);
        }
    }, []);

    const register = useCallback(
        async (email, password) => {
            setAuthLoading(true);
            try {
                await api.post('/auth/register', { email, password });
                return await login(email, password);
            } catch (error) {
                const message =
                    error.response?.data?.message || 'Не удалось зарегистрироваться.';
                return { ok: false, message, errors: error.response?.data?.errors };
            } finally {
                setAuthLoading(false);
            }
        },
        [login]
    );

    const value = {
        user,
        token,
        isAuthenticated: Boolean(token && user),
        isAdmin: user?.role === 'admin',
        loading,
        authLoading,
        login,
        register,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error('useAuth должен использоваться внутри AuthProvider');
    }
    return ctx;
};

export default AuthProvider;