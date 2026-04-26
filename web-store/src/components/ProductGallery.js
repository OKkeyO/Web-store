import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ProductGallery = ({ images }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    if (!images || images.length === 0) return null;

    const nextImage = () => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <>
            <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100">
                <img
                    src={images[currentIndex]}
                    alt={`Product view ${currentIndex + 1}`}
                    className="h-full w-full object-cover transition-all duration-500"
                />

                {images.length > 1 && (
                    <>
                        <button
                            onClick={prevImage}
                            className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center
                            rounded-full bg-white/90 text-gray-800 shadow-lg hover:bg-white transition-colors"
                            aria-label="Previous image"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                            onClick={nextImage}
                            className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center
                            rounded-full bg-white/90 text-gray-800 shadow-lg hover:bg-white transition-colors"
                            aria-label="Next image"
                        >
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </>
                )}
            </div>

            <div className="flex gap-2">
                {images.map((img, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`flex-1 aspect-square overflow-hidden rounded-lg border-2 transition-all ${
                            currentIndex === index
                                ? "border-blue-600 ring-2 ring-blue-600/20"
                                : "border-gray-200 hover:border-gray-300"
                        }`}
                    >
                        <img
                            src={img}
                            alt={`Thumbnail ${index + 1}`}
                            className="h-full w-full object-cover"
                        />
                    </button>
                ))}
            </div>
        </>
    );
};

export default ProductGallery;