import React, {useCallback, useEffect, useState} from "react";
import {Plus, Pencil, Trash2, X, ShieldCheck} from "lucide-react";
import api from "../api/axios";
import {normalizeProduct} from "../utils/productAdapter";

const emptyForm = {
    title: "",
    description: "",
    price: "",
    stock_quantity: "0",
    imagesText: "",
    category: "Electronics",
    rating: "0",
    rating_base: "Based on 0 reviews",
    specsText: "{}",
};

const parseImages = (imagesText) =>
    imagesText
        .split(/[\n,]/)
        .map((s) => s.trim())
        .filter(Boolean);

const parseSpecs = (specsText) => {
    const trimmed = specsText.trim();
    if (!trimmed) return {};
    try {
        const parsed = JSON.parse(trimmed);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
            return parsed;
        }
    } catch {
        const obj = {};
        trimmed.split("\n").forEach((line) => {
            const [key, ...rest] = line.split(":");
            if (key && rest.length > 0) {
                obj[key.trim()] = rest.join(":").trim();
            }
        });
        return obj;
    }
    return {};
};

const AdminDashboard = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState(emptyForm);

    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const fetchProducts = useCallback(async () => {
        setLoading(true);
        setErrorMessage("");
        try {
            const {data} = await api.get("/products", {
                params: {page: 1, limit: 100},
            });
            const rawItems = Array.isArray(data?.items)
                ? data.items
                : Array.isArray(data)
                    ? data
                    : [];
            setProducts(rawItems.map((item, idx) => normalizeProduct(item, idx)));
        } catch (err) {
            setErrorMessage(
                err.response?.data?.message || "Failed to load products."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    const handleChange = (e) => {
        const {name, value} = e.target;
        setForm((prev) => ({...prev, [name]: value}));
    };

    const handleStartEdit = (product) => {
        setErrorMessage("");
        setSuccessMessage("");
        setEditingId(product.id);
        setForm({
            title: product.title ?? product.name ?? "",
            description: product.description ?? "",
            price: String(product.price ?? product.cost ?? ""),
            stock_quantity: String(product.stock_quantity ?? 0),
            imagesText: Array.isArray(product.images) ? product.images.join("\n") : "",
            category: product.category ?? "Electronics",
            rating: String(product.rating ?? 0),
            rating_base: product.rating_base ?? product.ratingBase ?? "Based on 0 reviews",
            specsText:
                product.specs && typeof product.specs === "object"
                    ? JSON.stringify(product.specs, null, 2)
                    : "{}",
        });
        window.scrollTo({top: 0, behavior: "smooth"});
    };

    const handleCancelEdit = () => {
        setEditingId(null);
        setForm(emptyForm);
        setErrorMessage("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage("");
        setSuccessMessage("");

        const images = parseImages(form.imagesText);
        if (images.length === 0) {
            setErrorMessage("Please provide at least one image URL.");
            return;
        }

        const payload = {
            title: form.title.trim(),
            description: form.description.trim(),
            price: Number(form.price),
            stock_quantity: Number(form.stock_quantity),
            images,
            category: form.category.trim() || "Electronics",
            rating: Number(form.rating) || 0,
            rating_base: form.rating_base.trim() || "Based on 0 reviews",
            specs: parseSpecs(form.specsText),
        };

        setSubmitting(true);
        try {
            if (editingId !== null) {
                await api.put(`/products/${editingId}`, payload);
                setSuccessMessage(`Product #${editingId} updated.`);
            } else {
                await api.post("/products", payload);
                setSuccessMessage("Product created.");
            }
            setEditingId(null);
            setForm(emptyForm);
            await fetchProducts();
        } catch (err) {
            setErrorMessage(
                err.response?.data?.message || "Failed to save product."
            );
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        setErrorMessage("");
        setSuccessMessage("");
        setDeletingId(id);

        try {
            await api.delete(`/products/${id}`);
            setSuccessMessage(`Product #${id} deleted.`);
            if (editingId === id) {
                handleCancelEdit();
            }
            setProducts((prev) => prev.filter((item) => item.id !== id));
        } catch (err) {
            setErrorMessage(
                err.response?.data?.message || "Failed to delete product."
            );
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <div className="container mx-auto px-4 lg:px-8 py-8">
            <div className="mb-8 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                    <ShieldCheck className="h-7 w-7 text-blue-600"/>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Admin Panel
                        </h1>
                        <p className="text-sm text-gray-600">
                            Manage catalog items: create, edit, and delete products
                        </p>
                    </div>
                </div>
            </div>

            {errorMessage && (
                <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {errorMessage}
                </div>
            )}

            {successMessage && (
                <div className="mb-6 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                    {successMessage}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Форма создания / редактирования */}
                <div className="lg:col-span-1">
                    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-gray-900">
                                {editingId !== null
                                    ? `Edit Product #${editingId}`
                                    : "Add New Product"}
                            </h2>
                            {editingId !== null && (
                                <button
                                    type="button"
                                    onClick={handleCancelEdit}
                                    className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-gray-800"
                                >
                                    <X className="h-4 w-4"/>
                                    Cancel
                                </button>
                            )}
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Title
                                </label>
                                <input
                                    type="text"
                                    name="title"
                                    required
                                    value={form.title}
                                    onChange={handleChange}
                                    placeholder="Product title"
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Description
                                </label>
                                <textarea
                                    name="description"
                                    required
                                    rows={3}
                                    value={form.description}
                                    onChange={handleChange}
                                    placeholder="Product description"
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Price ($)
                                    </label>
                                    <input
                                        type="number"
                                        name="price"
                                        step="0.01"
                                        min="0.01"
                                        required
                                        value={form.price}
                                        onChange={handleChange}
                                        placeholder="99.99"
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Stock
                                    </label>
                                    <input
                                        type="number"
                                        name="stock_quantity"
                                        min="0"
                                        required
                                        value={form.stock_quantity}
                                        onChange={handleChange}
                                        placeholder="10"
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Category
                                    </label>
                                    <input
                                        type="text"
                                        name="category"
                                        required
                                        value={form.category}
                                        onChange={handleChange}
                                        placeholder="Audio"
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Rating (0–5)
                                    </label>
                                    <input
                                        type="number"
                                        name="rating"
                                        step="0.1"
                                        min="0"
                                        max="5"
                                        value={form.rating}
                                        onChange={handleChange}
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Rating Base Text
                                </label>
                                <input
                                    type="text"
                                    name="rating_base"
                                    value={form.rating_base}
                                    onChange={handleChange}
                                    placeholder="Based on 120 reviews"
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Image URLs (one per line or comma-separated)
                                </label>
                                <textarea
                                    name="imagesText"
                                    required
                                    rows={3}
                                    value={form.imagesText}
                                    onChange={handleChange}
                                    placeholder={"https://.../img1.jpg\nhttps://.../img2.jpg"}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Specs (JSON)
                                </label>
                                <textarea
                                    name="specsText"
                                    rows={2}
                                    value={form.specsText}
                                    onChange={handleChange}
                                    placeholder='{"Battery": "20h"}'
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 font-mono text-xs focus:border-blue-600 focus:outline-none"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={submitting}
                                className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors disabled:opacity-60"
                            >
                                <Plus className="h-4 w-4"/>
                                {submitting
                                    ? "Saving..."
                                    : editingId !== null
                                        ? "Save Changes"
                                        : "Create Product"}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Таблица товаров */}
                <div className="lg:col-span-2">
                    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
                        <div className="border-b border-gray-200 px-6 py-4">
                            <h2 className="text-lg font-semibold text-gray-900">
                                Products ({products.length})
                            </h2>
                        </div>

                        {loading ? (
                            <div className="p-8 text-center text-sm text-gray-500">
                                Loading products...
                            </div>
                        ) : products.length === 0 ? (
                            <div className="p-8 text-center text-sm text-gray-500">
                                No products found.
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                                    <tr>
                                        <th className="px-4 py-3">Product</th>
                                        <th className="px-4 py-3">Category</th>
                                        <th className="px-4 py-3">Price</th>
                                        <th className="px-4 py-3">Stock</th>
                                        <th className="px-4 py-3 text-right">Actions</th>
                                    </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                    {products.map((product) => (
                                        <tr key={product.id} className="hover:bg-gray-50">
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-3">
                                                    <img
                                                        src={product.images?.[0]}
                                                        alt={product.name}
                                                        className="h-10 w-10 rounded object-cover bg-gray-100"
                                                    />
                                                    <div>
                                                        <p className="font-medium text-gray-900">
                                                            {product.name}
                                                        </p>
                                                        <p className="text-xs text-gray-400">
                                                            ID: {product.id}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-gray-600">
                                                {product.category || "-"}
                                            </td>
                                            <td className="px-4 py-3 font-semibold text-blue-600">
                                                ${Number(product.cost).toFixed(2)}
                                            </td>
                                            <td className="px-4 py-3 text-gray-700">
                                                {product.stock_quantity}
                                            </td>
                                            <td className="px-4 py-3 text-right">
                                                <div className="inline-flex items-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleStartEdit(product)}
                                                        className="inline-flex items-center gap-1 rounded-lg border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100"
                                                    >
                                                        <Pencil className="h-3.5 w-3.5"/>
                                                        Edit
                                                    </button>
                                                    <button
                                                        type="button"
                                                        disabled={deletingId === product.id}
                                                        onClick={() => handleDelete(product.id)}
                                                        className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100 disabled:opacity-50"
                                                    >
                                                        <Trash2 className="h-3.5 w-3.5"/>
                                                        {deletingId === product.id
                                                            ? "Deleting..."
                                                            : "Delete"}
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;