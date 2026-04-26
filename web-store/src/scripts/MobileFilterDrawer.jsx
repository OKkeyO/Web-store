import React from "react";
import FilterContent from "../components/FilterSidebar";

const MobileFilterDrawer = ({ isOpen, onClose, ...filterProps }) => {
    return (
        <>
            <div
                className={`fixed inset-0 z-50 bg-black/50 transition-opacity duration-300 lg:hidden
                ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
                onClick={onClose}
            />

            <div
                className={`fixed inset-y-0 left-0 z-50 w-3/4 max-w-sm bg-white shadow-xl transition-transform 
                duration-500 ease-in-out lg:hidden
                ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
            >
                <FilterContent {...filterProps} onClose={onClose} />
            </div>
        </>
    );
};

export default MobileFilterDrawer;