import React, {useState} from "react";
import {ChevronDown} from "lucide-react";

const SortDropdown = ({sortBy, setSortBy}) => {
    const [isOpen, setIsOpen] = useState(false);

    const sortLabels = {
        "name-asc": "Name (A-Z)",
        "name-desc": "Name (Z-A)",
        "price-asc": "Price (Low to High)",
        "price-desc": "Price (High to Low)",
    };

    return (
        <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Sort by</span>
            <div className="relative">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex items-center justify-between gap-2 rounded-md border border-gray-300
                                bg-white px-3 py-2 text-sm w-[180px] hover:bg-gray-50 transition-colors shadow-sm">
                    <span>{sortLabels[sortBy]}</span>
                    <ChevronDown
                        className={`size-4 opacity-50 transition-transform ${isOpen ? 'rotate-180' : ''}`}/>
                </button>
                {isOpen && (
                    <div className="absolute top-full right-0 z-50 mt-1 min-w-[180px] overflow-hidden rounded-md border
                            border-gray-200 bg-white p-1 text-slate-950 shadow-md animate-in fade-in zoom-in-95">
                        {Object.entries(sortLabels).map(([key, label]) => (
                            <button
                                key={key}
                                onClick={() => {
                                    setSortBy(key);
                                    setIsOpen(false);
                                }}
                                className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-100 
                                        transition-colors ${sortBy === key ? 'bg-blue-50 text-blue-600' : ''}`}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default SortDropdown;