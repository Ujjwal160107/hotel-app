'use client';

import { useParams } from 'next/navigation';
import { hotels } from '@/data/hotels';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MapPin, Star, Share2, Heart, ShieldCheck, Users, BedDouble } from 'lucide-react';
import { useBooking } from '@/context/BookingContext';
import { cn } from '@/lib/utils';
import { HotelGallery } from '@/components/features/HotelGallery';
import { BookingModal } from '@/components/features/BookingModal';
import { useState } from 'react';

export default function HotelDetailsPage() {
    const params = useParams();
    const id = Number(params.id);
    const hotel = hotels.find((h) => h.id === id);
    const { isWishlisted, toggleWishlist } = useBooking();
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    if (!hotel) return <div className="container py-20 text-center">Hotel not found</div>;

    const liked = isWishlisted(hotel.id);

    return (
        <div className="container px-4 py-8 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 bg-primary/10 text-primary rounded text-xs font-semibold uppercase">{hotel.type}</span>
                        <div className="flex items-center text-primary text-sm font-semibold">
                            <Star className="h-4 w-4 fill-primary mr-1" />{hotel.rating} ({hotel.reviews} reviews)
                        </div>
                    </div>
                    <h1 className="text-3xl font-bold">{hotel.name}</h1>
                    <div className="flex items-center text-muted-foreground mt-1"><MapPin className="h-4 w-4 mr-1" /><span>{hotel.location}</span></div>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="icon"><Share2 className="h-4 w-4" /></Button>
                    <Button variant="outline" size="icon" onClick={() => toggleWishlist(hotel.id)} className={cn(liked && "text-red-500 hover:text-red-600")}>
                        <Heart className={cn("h-4 w-4", liked && "fill-current")} />
                    </Button>
                    <Button onClick={() => setIsBookingOpen(true)}>Reserve Now</Button>
                </div>
            </div>

            <HotelGallery hotel={hotel} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <section>
                        <h2 className="text-xl font-bold mb-3">About this property</h2>
                        <p className="text-muted-foreground leading-relaxed">{hotel.description}</p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                            {hotel.amenities.map(amenity => (
                                <div key={amenity} className="flex items-center gap-2 p-3 bg-secondary/50 rounded-lg">
                                    <ShieldCheck className="h-4 w-4 text-primary" />
                                    <span className="text-sm font-medium">{amenity}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold mb-4">Choose your room</h2>
                        <div className="space-y-4">
                            {hotel.rooms?.map(room => (
                                <Card key={room.id} className="p-4 flex flex-col md:flex-row gap-4 hover:shadow-md transition-shadow">
                                    <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden flex-shrink-0">
                                        <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1 flex flex-col justify-between">
                                        <div>
                                            <h3 className="font-bold text-lg">{room.name}</h3>
                                            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                                                <div className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {room.capacity} Guests</div>
                                                <div className="flex items-center gap-1"><BedDouble className="h-3.5 w-3.5" /> {room.bed}</div>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between mt-4">
                                            <div>
                                                <span className="text-lg font-bold">${hotel.price + room.price}</span>
                                                <span className="text-sm text-muted-foreground"> / night</span>
                                            </div>
                                            <Button variant="outline" size="sm" onClick={() => setIsBookingOpen(true)}>Select</Button>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="lg:col-span-1">
                    <div className="sticky top-24 border rounded-xl p-6 shadow-sm bg-card">
                        <div className="flex justify-between items-end mb-4">
                            <div><span className="text-2xl font-bold">${hotel.price}</span><span className="text-muted-foreground"> / night</span></div>
                            <div className="flex items-center text-sm font-semibold"><Star className="h-4 w-4 fill-primary mr-1" />{hotel.rating}</div>
                        </div>
                        <Button className="w-full text-lg h-12 mb-4" onClick={() => setIsBookingOpen(true)}>Check Availability</Button>
                        <div className="mt-6 space-y-3 pt-6 border-t text-sm">
                            <div className="flex justify-between"><span className="underline decoration-dotted">Base Price</span><span>${hotel.apiPrice}</span></div>
                            <div className="flex justify-between"><span className="underline decoration-dotted">Taxes & Fees</span><span>${hotel.taxes}</span></div>
                            <div className="flex justify-between font-bold text-lg pt-3 border-t"><span>Total</span><span>${hotel.price}</span></div>
                        </div>
                    </div>
                </div>
            </div>

            <BookingModal
                hotel={hotel}
                isOpen={isBookingOpen}
                onClose={() => setIsBookingOpen(false)}
                checkIn=""
                checkOut=""
                guests={2}
                totalPrice={hotel.price}
            />
        </div>
    );
}
