import React from "react";
import { SlidersHorizontal, Check, X } from "lucide-react";
import { Range, getTrackBackground } from "react-range";

const MIN = 0;
const MAX = 3000;
const STEP = 50;

const FilterSidebar = ({priceValues, setPriceValues, selectedRatings, setSelectedRatings, onClose}) => {

    const toggleRating = (rating) => {
        setSelectedRatings((prev) =>
            prev.includes(rating) ? prev.filter((r) => r !== rating) : [...prev, rating]
        );
    };

    return (
            <div className="sticky rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                <h2 className="mb-6 flex items-center gap-2 font-semibold">
                    <SlidersHorizontal className="h-5 w-5" />
                    Filters
                <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full lg:hidden fixed right-0 mr-2">
                    <X className="h-5 w-5" />
                </button>
                </h2>

                <div className="space-y-8">
                    <div>
                        <h3 className="mb-4 font-semibold text-sm">Rating</h3>
                        <div className="space-y-3">
                            {[5, 4, 3].map((rating) => (
                                <div key={rating} className="flex items-center space-x-2">
                                    <button
                                        onClick={() => toggleRating(rating)}
                                        className={`flex size-4 shrink-0 items-center justify-center rounded-[4px] 
                                        border transition-all ${
                                            selectedRatings.includes(rating)
                                                ? "bg-blue-600 border-blue-600 text-white"
                                                : "bg-white border-gray-300"
                                        }`}
                                    >
                                        {selectedRatings.includes(rating) && <Check className="size-3" strokeWidth={3} />}
                                    </button>
                                    <span className="text-sm text-gray-600 cursor-pointer" onClick={() => toggleRating(rating)}>
                    {rating}+ Stars
                  </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-4 font-semibold text-sm">Price Range</h3>
                        <div className="px-2">
                            <Range
                                values={priceValues}
                                step={STEP}
                                min={MIN}
                                max={MAX}
                                onChange={(values) => setPriceValues(values)}
                                renderTrack={({ props, children }) => (
                                    <div
                                        {...props}
                                        style={{
                                            ...props.style,
                                            height: "6px",
                                            width: "100%",
                                            borderRadius: "4px",
                                            background: getTrackBackground({
                                                values: priceValues,
                                                colors: ["#e5e7eb", "#2563eb", "#e5e7eb"],
                                                min: MIN,
                                                max: MAX,
                                            }),
                                        }}
                                        className="flex w-full"
                                    >
                                        {children}
                                    </div>
                                )}
                                renderThumb={({ props }) => (
                                    <div
                                        {...props}
                                        style={{
                                            ...props.style,
                                        }}
                                        className="h-5 w-5 rounded-full border-2 border-blue-600
                                        bg-white shadow-sm outline-none focus:ring-4 focus:ring-blue-500/20"
                                    />
                                )}
                            />
                            <div className="mt-4 flex items-center justify-between text-xs font-medium text-gray-500">
                                <span>${priceValues[0]}</span>
                                <span>${priceValues[1]}</span>
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={() => {
                            setSelectedRatings([]);
                            setPriceValues([0, 3000]);
                        }}
                        className="w-full rounded-lg border border-gray-300 py-2 text-sm font-medium
                        hover:bg-gray-50 transition-colors"
                    >
                        Clear All Filters
                    </button>
                </div>
            </div>
    );
};

export default FilterSidebar;