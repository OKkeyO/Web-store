import React, {useEffect, useState} from "react";
import {Link} from "react-router-dom";
import {Tag, Clock} from "lucide-react";

import api from "../api/axios";
import {normalizeProduct} from "../utils/productAdapter";
import ProductCard from "../components/ProductCard";

const Deals = () => {
    const targetId = [12, 13, 14, 15];

    const [dealsProducts, setDealsProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;

        const fetchDeals = async () => {
            setLoading(true);
            setError("");

            try {
                const {data} = await api.get("/products", {
                    params: {page: 1, limit: 50},
                });
                if (cancelled) return;

                const rawItems = Array.isArray(data?.items)
                    ? data.items
                    : Array.isArray(data)
                        ? data
                        : [];

                const filtered = rawItems
                    .map((item, idx) => normalizeProduct(item, idx))
                    .filter((product) => targetId.includes(Number(product.id)));

                setDealsProducts(filtered);
            } catch (err) {
                if (!cancelled) {
                    setError(
                        err.response?.data?.message ||
                        "Failed to load special deals."
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        fetchDeals();

        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <div className="container mx-auto px-4 lg:px-8 py-8">
            <div className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                    <Tag color="blue"/>
                    <h1 className="text-2xl font-semibold">Special Deals</h1>
                </div>
                <p className="text-gray-600">
                    Limited time offers on our best products - Don&apos;t miss out!
                </p>
            </div>

            <div className="mb-8 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div>
                        <h2 className="mb-2 text-white text-xl font-semibold">
                            Flash Sale Event
                        </h2>
                        <p className="text-blue-100">
                            Save up to 30% on selected items
                        </p>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg bg-white/20 px-6 py-3 backdrop-blur-sm">
                        <Clock color="white" size={20}/>
                        <span className="font-semibold">Ends in 2 days</span>
                    </div>
                </div>
            </div>

            {error && (
                <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {error}
                </div>
            )}

            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {targetId.map((id) => (
                        <div
                            key={id}
                            className="h-80 animate-pulse rounded-lg border border-gray-200 bg-white p-4"
                        />
                    ))}
                </div>
            ) : dealsProducts.length === 0 ? (
                <div className="rounded-lg border border-gray-200 bg-white p-10 text-center text-gray-500">
                    No special deals available right now.
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {dealsProducts.map((product) => (
                        <div key={product.id} className="relative">
                            <div
                                className="absolute -top-2 -right-2 z-10 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white shadow-lg">
                                Save 20%
                            </div>
                            <ProductCard product={product}/>
                        </div>
                    ))}
                </div>
            )}

            <div className="mt-12 text-center">
                <p className="mb-4 text-gray-600">Want to see more products?</p>
                <Link
                    to="/"
                    className="inline-block rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700 transition-colors"
                >
                    Browse All Products
                </Link>
            </div>
        </div>
    );
};

export default Deals;