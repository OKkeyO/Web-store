import React from "react";
import {Link} from "react-router-dom";

import Audio from "../images/products/Headphones-1.jfif";
import Computers from "../images/products/Laptop-1.jfif";
import Wearables from "../images/products/Watch-1.jfif";
import Photography from "../images/products/Camera-1.jfif";
import Tablets from "../images/products/Tablet-1.jfif";

function Tab(props) {
    return(
        <Link to="/" className="group relative aspect-video overflow-hidden rounded-lg border border-gray-200
        bg-white shadow-sm hover:shadow-lg transition-shadow">
            <img src={props.source} alt={props.alternate}
                 className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                <div className="text-white">
                    <h3 className="font-semibold text-xl mb-1">
                        {props.title}
                    </h3>
                    <p className="text-sm text-gray-200">
                        {props.description}
                    </p>
                </div>
            </div>
        </Link>
    )
}

const Categories = () => {
    return (
        <>
            <div className="container mx-auto px-4 lg:px-8 py-8">
                <h1 className="mb-2 text-2xl">Product Categories</h1>
                <p className="mb-8 text-gray-600">Browse our wide selection of premium electronics by category</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Tab source={Audio} alternate="Audio" title="Audio" description="2 products" />
                    <Tab source={Computers} alternate="Computers" title="Computers" description="1 products" />
                    <Tab source={Wearables} alternate="Wearables" title="Wearables" description="1 products" />
                    <Tab source={Photography} alternate="Photography" title="Photography" description="1 products" />
                    <Tab source={Tablets} alternate="Tablets" title="Tablets" description="1 products" />
                </div>
            </div>
        </>
    )
}

export default Categories;