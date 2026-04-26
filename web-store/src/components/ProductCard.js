import React from "react";
import Rating from "../scripts/Rating";

const ProductCard = ({ product }) => {
    return (
        <>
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
        </>
    )
}

export default ProductCard;