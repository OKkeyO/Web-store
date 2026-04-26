import React from 'react';
import { Star, StarHalf } from 'lucide-react';

const Rating = ({ value }) => {
    return (
        <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((index) => {
                    if (value >= index) {
                        return (
                            <Star
                                key={index}
                                size={16}
                                className="fill-yellow-400 text-yellow-400"
                            />
                        );
                    } else if (value >= index - 0.5) {
                        return (
                            <StarHalf
                                key={index}
                                size={16}
                                className="fill-yellow-400 text-yellow-400"
                            />
                        );
                    } else {
                        return (
                            <Star
                                key={index}
                                size={16}
                                className="fill-gray-200 text-gray-200"
                            />
                        );
                    }
                })}
            </div>

            { }
            <span className="text-sm text-gray-600">({value})</span>
        </div>
    );
};

export default Rating;