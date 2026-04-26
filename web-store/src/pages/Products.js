import React, {useState} from "react";
import {Link} from "react-router-dom";

import Rating from "../scripts/Rating";
import MobileFilterDrawer from "../scripts/MobileFilterDrawer";
import SortDropdown from "../components/SortDropdown";
import FilterSidebar from "../components/FilterSidebar";

import {products} from "../data/merchandise";

import { SlidersHorizontal } from "lucide-react";


function Product(props) {
    return (
        <Link to={props.link} className="group block overflow-hidden rounded-lg border
        border-gray-200 bg-white transition-shadow hover:shadow-lg">
            <div className="aspect-square overflow-hidden bg-gray-100">
                <img src={props.source} alt={props.name}
                     className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"/>
            </div>
            <div className="p-4">
                <h3 className="mb-2 line-clamp-2 text-xl font-semibold">{props.name}</h3>
                <div className="mb-3">
                    <Rating value={props.rating}/>
                </div>
                <div className="flex items-center justify-between">
                    <span className="font-bold text-lg text-blue-600">
                        ${props.cost}
                    </span>
                    <span className="text-xs text-gray-500 uppercase">
                        {props.category}
                    </span>
                </div>
            </div>
        </Link>
    )
}

const Products = () => {

    const [priceValues, setPriceValues] = useState([0, 3000]);
    const [selectedRatings, setSelectedRatings] = useState([]);
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    const filteredProducts = products.filter((product) => {
        const isWithinPrice =
            product.cost >= priceValues[0] &&
            product.cost <= priceValues[1];

        const isRightRating =
            selectedRatings.length === 0 ||
            selectedRatings.some(r => product.rating >= r);

        return isWithinPrice && isRightRating;
    });

    const [sortBy, setSortBy] = useState("name-asc");

    const sortedProducts = [...filteredProducts].sort((a, b) => {
        if (sortBy === "price-asc") return a.cost - b.cost;
        if (sortBy === "price-desc") return b.cost - a.cost;
        if (sortBy === "name-asc") return a.name.localeCompare(b.name);
        if (sortBy === "name-desc") return b.name.localeCompare(a.name);
        return 0;
    });

    return (
        <>
            <div className="container mx-auto px-4 py-6 lg:px-8">
                <div className="mb-8">
                    <h1 className="mb-2 text-2xl">Premium Electronics</h1>
                    <p className="text-gray-600">Discover our curated collection of high-quality tech products</p>
                </div>
                <button onClick={() => setIsMobileOpen(true)}
                        className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white
                px-4 py-2 text-sm lg:hidden hover:bg-gray-50 transition-colors">
                    <SlidersHorizontal className="h-5 w-5" />
                    Filters
                </button>
                <MobileFilterDrawer
                    isOpen={isMobileOpen}
                    onClose={() => setIsMobileOpen(false)}
                    priceValues={priceValues}
                    setPriceValues={setPriceValues}
                    selectedRatings={selectedRatings}
                    setSelectedRatings={setSelectedRatings}
                />
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2">
                        <p className="text-sm text-gray-600">{products.length} products</p>
                    </div>
                    <SortDropdown sortBy={sortBy} setSortBy={setSortBy} />
                </div>
                <div className="flex gap-8">
                    <aside className="hidden lg:block w-64 flex-shrink-0">
                        <FilterSidebar priceValues={priceValues}
                                       setPriceValues={setPriceValues}
                                       selectedRatings={selectedRatings}
                                       setSelectedRatings={setSelectedRatings}/>
                    </aside>
                    <div className="flex-1">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {sortedProducts.map(product => (
                                <Product link="/" source={product.image} name={product.name} cost={product.cost}
                                         category={product.category} rating={product.rating}/>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Products;