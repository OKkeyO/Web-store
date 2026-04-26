import React from "react";
import {useParams, Link} from "react-router-dom";

import {products} from "../data/merchandise";

import Rating from "../scripts/Rating";
import AddToCart from "../scripts/AddToCartSection";
import ProductCard from "../components/ProductCard";
import Accordion from "../components/ProductAccordion";
import Gallery from "../components/ProductGallery";


const ProductDetail = () => {

    const {id} = useParams();
    const product = products.find((item) => item.id === Number(id));

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="mb-4 text-2xl font-semibold">
                        Product not found
                    </h1>
                    <Link to={`/`} className="text-blue-600 hover:text-blue-700">
                        Return to Catalog
                    </Link>
                </div>
            </div>
        )
    }

    const relatedProducts = products
        .filter(item =>
            item.category === product.category &&
            item.id !== product.id
        ).slice(0, 3)


    return (
        <>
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
                                <p className="mt-2 text-sm text-gray-600">{product.ratingBase}</p>
                            </div>
                            <div className="flex items-baseline gap-2">
                            <span className="font-bold text-3xl text-blue-600">
                                ${product.cost}
                            </span>
                                <span className="text-sm text-gray-500">Free shipping</span>
                            </div>
                        </div>
                        <div className="rounded-lg bg-blue-50 p-4">
                            <h3 className="mb-2 font-semibold text-sm">Key Highlights</h3>
                            <ul className="space-y-1 text-sm">
                                {Object.entries(product.specs).map(([key, value]) => (
                                    <li key={key} className="flex items-center gap-2">
                                        <div className="h-1.5 w-1.5 rounded-full bg-blue-600"></div>
                                        <span className="font-medium">{key}:</span>
                                        <span className="">{value}</span>
                                    </li>
                                )).slice(0, 3)}
                            </ul>
                        </div>
                        <div>
                            <h2 className="mb-3 text-xl font-semibold">Description</h2>
                            <p className="text-gray-700 leading-relaxed">{product.description}</p>
                        </div>
                        <AddToCart product={product} />
                        <div>
                            <Accordion product={product}/>
                        </div>
                    </div>
                </div>
                {relatedProducts.map((product) => (
                    <div>
                        <h2 className="mb-6 text-2xl">Related Products</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            <Link key={product.id} to={`/product/${product.id}`}
                                  className="group block overflow-hidden rounded-lg border
                                      border-gray-200 bg-white transition-shadow hover:shadow-lg">
                                <ProductCard key={product.id} product={product}/>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}

export default ProductDetail;