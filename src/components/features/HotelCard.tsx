'use client';

import { Hotel } from '@/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, Star, MapPin } from 'lucide-react';
import Link from 'next/link';
import { useBooking } from '@/context/BookingContext';
import { cn } from '@/lib/utils';

export function HotelCard({ hotel }: { hotel: Hotel }) {
    const { toggleWishlist, isWishlisted } = useBooking();
    const liked = isWishlisted(hotel.id);

    return (
        <Card className="group overflow-hidden flex flex-col h-full transition-all hover:shadow-lg border-border/50">
            <div className="relative aspect-[4/3] overflow-hidden">
                <img
                    src={hotel.image}
                    alt={hotel.name}
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                />
                <button
                    onClick={() => toggleWishlist(hotel.id)}
                    className="absolute top-3 right-3 p-2 rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-black/40 transition-colors"
                >
                    <Heart className={cn("h-5 w-5", liked && "fill-red-500 text-red-500")} />
                </button>
                <div className="absolute bottom-3 left-3 px-2 py-1 bg-black/60 backdrop-blur-sm rounded text-xs text-white font-medium">
                    {hotel.type}
                </div>
            </div>

            <CardHeader className="p-4 pb-2">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="font-semibold text-lg line-clamp-1">{hotel.name}</h3>
                        <div className="flex items-center text-sm text-muted-foreground mt-1">
                            <MapPin className="h-3.5 w-3.5 mr-1" />
                            <span className="line-clamp-1">{hotel.location}</span>
                        </div>
                    </div>
                    <div className="flex items-center bg-primary/10 px-2 py-1 rounded text-primary text-sm font-semibold">
                        <Star className="h-3.5 w-3.5 mr-1 fill-primary" />
                        {hotel.rating}
                    </div>
                </div>
            </CardHeader>

            <CardContent className="p-4 pt-2 flex-1">
                <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                    {hotel.amenities.slice(0, 3).map((amenity) => (
                        <span key={amenity} className="bg-secondary px-2 py-1 rounded-sm">
                            {amenity}
                        </span>
                    ))}
                    {hotel.amenities.length > 3 && (
                        <span className="bg-secondary px-2 py-1 rounded-sm">
                            +{hotel.amenities.length - 3}
                        </span>
                    )}
                </div>
            </CardContent>

            <CardFooter className="p-4 border-t flex items-center justify-between">
                <div>
                    <span className="text-xl font-bold">${hotel.price}</span>
                    <span className="text-muted-foreground text-sm"> / night</span>
                </div>
                <Link href={`/hotel/${hotel.id}`}>
                    <Button variant="default" size="sm">
                        View Details
                    </Button>
                </Link>
            </CardFooter>
        </Card>
    );
}
