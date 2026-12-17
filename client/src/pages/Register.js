import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Mail, Lock, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Register = () => {
    const { register, authLoading } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');
        setFieldErrors({});

        if (password.length < 6) {
            setErrorMessage('Пароль должен содержать минимум 6 символов.');
            return;
        }

        if (password !== confirmPassword) {
            setErrorMessage('Пароли не совпадают.');
            return;
        }

        const result = await register(email.trim(), password);
        if (!result.ok) {
            setErrorMessage(result.message || 'Не удалось создать аккаунт.');
            if (result.errors && typeof result.errors === 'object') {
                setFieldErrors(result.errors);
            }
            return;
        }

        navigate('/');
    };

    return (
        <div className="mx-auto flex min-h-[75vh] max-w-md items-center justify-center px-4 py-12">
            <div className="w-full rounded-lg border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-6 text-center">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                        <UserPlus className="h-6 w-6" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">Регистрация</h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Создайте аккаунт покупателя для оформления покупок
                    </p>
                </div>

                {errorMessage && (
                    <div
                        role="alert"
                        className="mb-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                    >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                        <div>
                            <p>{errorMessage}</p>
                            {Object.values(fieldErrors)
                                .flat()
                                .filter(Boolean)
                                .map((err, idx) => (
                                    <p key={idx} className="mt-1 text-xs text-red-600">
                                        • {err}
                                    </p>
                                ))}
                        </div>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label
                            htmlFor="register-email"
                            className="mb-1.5 block text-sm font-medium text-gray-700"
                        >
                            Email
                        </label>
                        <div className="relative">
                            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            <input
                                id="register-email"
                                type="email"
                                required
                                autoComplete="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-3 text-sm text-gray-900 placeholder-gray-400 transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                            />
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="register-password"
                            className="mb-1.5 block text-sm font-medium text-gray-700"
                        >
                            Пароль
                        </label>
                        <div className="relative">
                            <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            <input
                                id="register-password"
                                type="password"
                                required
                                minLength={6}
                                autoComplete="new-password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Минимум 6 символов"
                                className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-3 text-sm text-gray-900 placeholder-gray-400 transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                            />
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="register-confirm-password"
                            className="mb-1.5 block text-sm font-medium text-gray-700"
                        >
                            Повторите пароль
                        </label>
                        <div className="relative">
                            <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            <input
                                id="register-confirm-password"
                                type="password"
                                required
                                minLength={6}
                                autoComplete="new-password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Повторите пароль"
                                className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-3 text-sm text-gray-900 placeholder-gray-400 transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={authLoading}
                        className="mt-2 flex w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {authLoading ? 'Создаём аккаунт...' : 'Зарегистрироваться'}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-600">
                    Уже есть аккаунт?{' '}
                    <Link
                        to="/login"
                        className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
                    >
                        Войти
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Register;