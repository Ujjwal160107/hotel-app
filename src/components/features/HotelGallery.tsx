'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Hotel } from '@/types';

export function HotelGallery({ hotel }: { hotel: Hotel }) {
    const [activeImage, setActiveImage] = useState(0);

    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 aspect-[2/1] md:aspect-[2.5/1] mb-8 group animate-in fade-in duration-700">
            <div
                className="md:col-span-2 md:row-span-2 relative rounded-xl overflow-hidden cursor-pointer shadow-sm"
                onClick={() => setActiveImage(0)}
            >
                <img
                    src={hotel.images[0]}
                    alt={hotel.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
            </div>
            <div className="relative rounded-xl overflow-hidden cursor-pointer shadow-sm hidden md:block">
                <img src={hotel.images[1] || hotel.images[0]} alt="Room view" className="w-full h-full object-cover hover:opacity-90" />
            </div>
            <div className="relative rounded-xl overflow-hidden cursor-pointer shadow-sm hidden md:block">
                <img src={hotel.images[2] || hotel.images[0]} alt="Amenity view" className="w-full h-full object-cover hover:opacity-90" />
            </div>
            <div className="relative rounded-xl overflow-hidden cursor-pointer shadow-sm hidden md:block">
                <img src={hotel.images[0]} alt="Another view" className="w-full h-full object-cover brightness-50" />
                <div className="absolute inset-0 flex items-center justify-center text-white font-semibold text-lg hover:bg-black/10 transition-colors">
                    +5 Photos
                </div>
            </div>
        </div>
    );
}
