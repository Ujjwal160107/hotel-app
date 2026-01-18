'use client';

import { useState } from 'react';
import { amenitiesList } from '@/data/hotels';

type FiltersProps = {
    priceRange: [number, number];
    setPriceRange: (range: [number, number]) => void;
    selectedAmenities: string[];
    setSelectedAmenities: (amenities: string[]) => void;
    rating: number;
    setRating: (rating: number) => void;
    minPrice: number;
    maxPrice: number;
};

export function Filters({
    priceRange,
    setPriceRange,
    selectedAmenities,
    setSelectedAmenities,
    rating,
    setRating,
    minPrice,
    maxPrice,
}: FiltersProps) {

    const toggleAmenity = (name: string) => {
        if (selectedAmenities.includes(name)) {
            setSelectedAmenities(selectedAmenities.filter((a) => a !== name));
        } else {
            setSelectedAmenities([...selectedAmenities, name]);
        }
    };

    return (
        <div className="space-y-6">

            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Price Range</h3>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                </div>
                <input
                    type="range"
                    min={minPrice}
                    max={maxPrice}
                    step={10}
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                />
            </div>


            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Star Rating</h3>
                <div className="flex flex-col gap-2">
                    {[5, 4, 3, 2, 1].map((star) => (
                        <label key={star} className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors">
                            <input
                                type="radio"
                                name="rating"
                                checked={rating === star}
                                onChange={() => setRating(rating === star ? 0 : star)}
                                className="accent-primary h-4 w-4"
                            />
                            <span className="text-sm">{star} Stars & Up</span>
                        </label>
                    ))}
                </div>
            </div>


            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Amenities</h3>
                <div className="grid grid-cols-1 gap-2">
                    {amenitiesList.map((amenity) => (
                        <label key={amenity.name} className="flex items-center gap-2 cursor-pointer hover:bg-secondary/50 p-2 rounded transition-colors text-sm">
                            <input
                                type="checkbox"
                                checked={selectedAmenities.includes(amenity.name)}
                                onChange={() => toggleAmenity(amenity.name)}
                                className="rounded border-gray-300 text-primary focus:ring-primary h-4 w-4 accent-primary"
                            />
                            <span>{amenity.name}</span>
                        </label>
                    ))}
                </div>
            </div>
        </div>
    );
}
