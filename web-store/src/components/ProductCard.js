import React from "react";
import {Link} from "react-router-dom";

import Rating from "../scripts/Rating";
import AddToCart from "../scripts/AddToCartSection";


const ProductCard = ({ product }) => {
    return (
        <div className="group block overflow-hidden rounded-lg border
                                      border-gray-200 bg-white transition-shadow hover:shadow-lg">
            <Link key={product.id} to={`/product/${product.id}`}
                  >
                <div className="aspect-square overflow-hidden bg-gray-100">
                    <img src={product.images[0]} alt={product.name}
                         className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"/>
                </div>
                <div className="p-4">
                    <h3 className="mb-2 line-clamp-2 text-xl font-semibold">{product.name}</h3>
                    <div className="mb-3">
                        <Rating value={product.rating}/>
                    </div>
                    <div className="flex items-center justify-between">
                    <span className="font-bold text-lg text-blue-600">
                        ${product.cost}
                    </span>
                        <span className="text-xs text-gray-500 uppercase">
                        {product.category}
                    </span>
                    </div>
                </div>
            </Link>
            <div className="p-4">
                <AddToCart product={product} />
            </div>
        </div>
    )
}

export default ProductCard;