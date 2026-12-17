import React, {useEffect, useState} from "react";
import {useParams, Link} from "react-router-dom";

import api from "../api/axios";
import {normalizeProduct} from "../utils/productAdapter";
import Rating from "../scripts/Rating";
import AddToCart from "../scripts/AddToCartSection";
import ProductCard from "../components/ProductCard";
import Accordion from "../components/ProductAccordion";
import Gallery from "../components/ProductGallery";

const ProductDetail = () => {
    const {id} = useParams();

    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        let cancelled = false;

        const fetchProductDetail = async () => {
            setLoading(true);
            setNotFound(false);

            try {
                const {data} = await api.get(`/products/${id}`);
                if (cancelled) return;

                const rawProduct = data?.product ?? data;
                if (!rawProduct || !rawProduct.id) {
                    setNotFound(true);
                    setProduct(null);
                    return;
                }

                const normalized = normalizeProduct(rawProduct, Number(id) || 0);
                setProduct(normalized);

                try {
                    const relatedRes = await api.get("/products", {
                        params: {limit: 12},
                    });
                    if (cancelled) return;

                    const list = Array.isArray(relatedRes.data?.items)
                        ? relatedRes.data.items
                        : Array.isArray(relatedRes.data)
                            ? relatedRes.data
                            : [];

                    const filtered = list
                        .map((item, idx) => normalizeProduct(item, idx))
                        .filter(
                            (item) =>
                                item.id !== normalized.id &&
                                item.category &&
                                normalized.category &&
                                item.category.toLowerCase() ===
                                normalized.category.toLowerCase()
                        )
                        .slice(0, 3);

                    setRelatedProducts(filtered);
                } catch {
                    if (!cancelled) setRelatedProducts([]);
                }
            } catch (err) {
                if (!cancelled) {
                    if (err.response?.status === 404) {
                        setNotFound(true);
                    }
                    setProduct(null);
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        fetchProductDetail();

        return () => {
            cancelled = true;
        };
    }, [id]);

    if (loading) {
        return (
            <div className="container mx-auto px-4 lg:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="aspect-square animate-pulse rounded-lg bg-gray-200"/>
                    <div className="space-y-4">
                        <div className="h-8 w-2/3 animate-pulse rounded bg-gray-200"/>
                        <div className="h-6 w-1/3 animate-pulse rounded bg-gray-200"/>
                        <div className="h-28 animate-pulse rounded bg-gray-200"/>
                    </div>
                </div>
            </div>
        );
    }

    if (notFound || !product) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="mb-4 text-2xl font-semibold">
                        Product not found
                    </h1>
                    <Link to="/" className="text-blue-600 hover:text-blue-700">
                        Return to Catalog
                    </Link>
                </div>
            </div>
        );
    }

    const specsEntries =
        product.specs && typeof product.specs === "object"
            ? Object.entries(product.specs)
            : [];

    return (
        <div className="container mx-auto px-4 lg:px-8 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
                <div className="space-y-4">
                    <Gallery images={product.images}/>
                </div>

                <div className="space-y-6">
                    <div>
                        <h1 className="mb-3 text-2xl font-semibold">{product.name}</h1>
                        <div className="mb-4">
                            <Rating value={product.rating}/>
                            {product.ratingBase && (
                                <p className="mt-2 text-sm text-gray-600">
                                    {product.ratingBase}
                                </p>
                            )}
                        </div>
                        <div className="flex items-baseline gap-2">
                            <span className="font-bold text-3xl text-blue-600">
                                ${Number(product.cost).toFixed(2)}
                            </span>
                            <span className="text-sm text-gray-500">Free shipping</span>
                        </div>
                    </div>

                    {specsEntries.length > 0 && (
                        <div className="rounded-lg bg-blue-50 p-4">
                            <h3 className="mb-2 font-semibold text-sm">Key Highlights</h3>
                            <ul className="space-y-1 text-sm">
                                {specsEntries.slice(0, 3).map(([key, value]) => (
                                    <li key={key} className="flex items-center gap-2">
                                        <div className="h-1.5 w-1.5 rounded-full bg-blue-600"/>
                                        <span className="font-medium">{key}:</span>
                                        <span>{String(value)}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div>
                        <h2 className="mb-3 text-xl font-semibold">Description</h2>
                        <p className="text-gray-700 leading-relaxed">
                            {product.description}
                        </p>
                    </div>

                    <AddToCart product={product}/>

                    <div>
                        <Accordion product={product}/>
                    </div>
                </div>
            </div>

            {relatedProducts.length > 0 && (
                <div>
                    <h2 className="mb-6 text-2xl font-semibold">Related Products</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {relatedProducts.map((related) => (
                            <ProductCard key={related.id} product={related}/>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductDetail;