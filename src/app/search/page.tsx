'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { hotels } from '@/data/hotels';
import { HotelCard } from '@/components/features/HotelCard';
import { Filters } from '@/components/features/Filters';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { LayoutGrid, List as ListIcon, SlidersHorizontal, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

function SearchContent() {
    const searchParams = useSearchParams();
    const locationQuery = searchParams.get('location')?.toLowerCase() || '';

    const [isLoading, setIsLoading] = useState(true);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');


    const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
    const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
    const [rating, setRating] = useState(0);
    const [sortBy, setSortBy] = useState('recommended');
    const [showMobileFilters, setShowMobileFilters] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 800);
        return () => clearTimeout(timer);
    }, [locationQuery]);

    const filteredHotels = useMemo(() => {
        return hotels.filter((hotel) => {
            const loc = locationQuery;
            const matchesLocation = loc ? hotel.location.toLowerCase().includes(loc) || hotel.name.toLowerCase().includes(loc) : true;
            const matchesPrice = hotel.price >= priceRange[0] && hotel.price <= priceRange[1];
            const matchesAmenities = selectedAmenities.every(a => hotel.amenities.includes(a));
            const matchesRating = hotel.rating >= rating;
            return matchesLocation && matchesPrice && matchesAmenities && matchesRating;
        }).sort((a, b) => {
            if (sortBy === 'priceAsc') return a.price - b.price;
            if (sortBy === 'priceDesc') return b.price - a.price;
            if (sortBy === 'rating') return b.rating - a.rating;
            return 0;
        });
    }, [locationQuery, priceRange, selectedAmenities, rating, sortBy]);

    return (
        <div className="container px-4 py-8">
            <div className="flex flex-col lg:flex-row gap-8">
                <aside className="hidden lg:block w-64 flex-shrink-0">
                    <div className="sticky top-24 border rounded-lg p-6 bg-card shadow-sm h-[calc(100vh-8rem)] overflow-y-auto">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="font-bold text-xl">Filters</h2>
                            <SlidersHorizontal className="h-5 w-5" />
                        </div>
                        <Filters
                            priceRange={priceRange} setPriceRange={setPriceRange}
                            selectedAmenities={selectedAmenities} setSelectedAmenities={setSelectedAmenities}
                            rating={rating} setRating={setRating}
                            minPrice={0} maxPrice={1000}
                        />
                    </div>
                </aside>

                <div className="flex-1">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                        <div>
                            <h1 className="text-2xl font-bold">{locationQuery ? `Results for "${searchParams.get('location')}"` : 'All Hotels'}</h1>
                            <p className="text-muted-foreground">{filteredHotels.length} properties found</p>
                        </div>
                        <div className="flex items-center gap-2 w-full sm:w-auto">
                            <select
                                className="h-10 w-[160px] rounded-md border bg-background px-3 py-2 text-sm"
                                value={sortBy} onChange={(e) => setSortBy(e.target.value)}
                            >
                                <option value="recommended">Recommended</option>
                                <option value="priceAsc">Price: Low to High</option>
                                <option value="priceDesc">Price: High to Low</option>
                                <option value="rating">Rating</option>
                            </select>
                            <div className="flex border rounded-md overflow-hidden bg-background">
                                <button onClick={() => setViewMode('grid')} className={cn("p-2", viewMode === 'grid' && "bg-accent")}><LayoutGrid className="h-5 w-5" /></button>
                                <button onClick={() => setViewMode('list')} className={cn("p-2", viewMode === 'list' && "bg-accent")}><ListIcon className="h-5 w-5" /></button>
                            </div>
                        </div>
                    </div>

                    <div className="lg:hidden mb-6">
                        <Button variant="outline" className="w-full" onClick={() => setShowMobileFilters(!showMobileFilters)}>
                            <SlidersHorizontal className="h-4 w-4 mr-2" /> {showMobileFilters ? 'Hide Filters' : 'Show Filters'}
                        </Button>
                        {showMobileFilters && (
                            <div className="mt-4 p-4 border rounded-lg bg-card animate-in slide-in-from-top-2">
                                <Filters
                                    priceRange={priceRange} setPriceRange={setPriceRange}
                                    selectedAmenities={selectedAmenities} setSelectedAmenities={setSelectedAmenities}
                                    rating={rating} setRating={setRating}
                                    minPrice={0} maxPrice={1000}
                                />
                            </div>
                        )}
                    </div>

                    {isLoading ? (
                        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                <div key={i} className="space-y-4">
                                    <Skeleton className="h-[250px] w-full rounded-xl" />
                                    <div className="space-y-2"><Skeleton className="h-4 w-[250px]" /><Skeleton className="h-4 w-[200px]" /></div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className={cn("grid gap-6", viewMode === 'grid' ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3" : "grid-cols-1")}>
                            {filteredHotels.length > 0 ? (
                                filteredHotels.map((hotel) => (
                                    <div key={hotel.id} className={viewMode === 'list' ? "w-full" : ""}> <HotelCard hotel={hotel} /> </div>
                                ))
                            ) : (
                                <div className="col-span-full py-20 text-center">
                                    <h3 className="text-xl font-semibold">No hotels found</h3>
                                    <Button variant="link" onClick={() => { setPriceRange([0, 1000]); setSelectedAmenities([]); setRating(0); }} className="mt-4">Reset Filters</Button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="container py-20"><Skeleton className="h-96 w-full" /></div>}>
            <SearchContent />
        </Suspense>
    );
}
