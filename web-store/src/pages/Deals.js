import React from "react";
import {Link} from "react-router-dom";
import {Tag, Clock} from "lucide-react"

import {products} from "../data/merchandise";
import ProductCard from "../components/ProductCard";

const Deals = () => {

    const targetId = [2,3,4,5];

    return (
        <>
            <div className="container mx-auto px-4 lg:px-8 py-8">
                <div className="mb-8">
                    <div className="flex items-center gap-2 mb-2">
                        <Tag color="blue"></Tag>
                        <h1 className="text-2xl font-semibold">Special Deals</h1>
                    </div>
                    <p className="text-gray-600">
                        Limited time offers on our best products - Don't miss out!
                    </p>
                </div>
                <div className="mb-8 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <div>
                            <h2 className="mb-2 text-white text-xl font-semibold">Flash Sale Event</h2>
                            <p className="text-blue-100">Save up to 30% on selected items</p>
                        </div>
                        <div className="flex items-center gap-2 rounded-lg bg-white/20 px-6 py-3 backdrop-blur-sm">
                            <Clock color="white" size={20}/>
                            <span className="font-semibold">Ends in 2 days</span>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products
                        .filter((product) => targetId.includes(product.id))
                        .map(product => (
                        <div key={product.id} className="relative">
                            <div className="absolute -top-2 -right-2 z-10 rounded-full bg-red-600
                            px-3 py-1 text-xs font-semibold text-white shadow-lg">
                                Save 20%
                            </div>
                            <ProductCard product={product}/>
                        </div>
                    ))}
                </div>
                <div className="mt-12 text-center">
                    <p className="mb-4 text-gray-600">Want to see more products?</p>
                    <Link to={`/`} className="inline-block rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white
                        hover:bg-blue-700 transition-colors">
                        Browse All Products</Link>
                </div>
            </div>
        </>
    )
}

export default Deals;