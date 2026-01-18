'use client';

import { useAuth } from '@/context/AuthContext';
import { useBooking } from '@/context/BookingContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { HotelCard } from '@/components/features/HotelCard';
import { hotels } from '@/data/hotels';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Calendar, XCircle } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProfilePage() {
    const { user, isLoading: authLoading } = useAuth();
    const { bookings, wishlist, cancelBooking } = useBooking();
    const router = useRouter();

    useEffect(() => {
        if (!authLoading && !user) {
            router.push('/login');
        }
    }, [user, authLoading, router]);

    if (authLoading || !user) {
        return <div className="container py-20 px-4"><Skeleton className="h-64 w-full" /></div>;
    }

    const wishlistedHotels = hotels.filter((h) => wishlist.includes(h.id));

    return (
        <div className="container px-4 py-8 max-w-5xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
                <div className="h-20 w-20 rounded-full overflow-hidden bg-primary/10">
                    <img src={user.image} alt={user.firstName} className="h-full w-full object-cover" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold">{user.firstName} {user.lastName}</h1>
                    <p className="text-muted-foreground">{user.email}</p>
                </div>
            </div>

            <div className="space-y-6">
                <h2 className="text-xl font-bold border-b pb-2">My Bookings</h2>

                {bookings.length > 0 ? (
                    <div className="grid gap-4">
                        {bookings.map((booking) => (
                            <Card key={booking.id} className="p-4 flex flex-col md:flex-row gap-4 overflow-hidden">
                                <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden flex-shrink-0 bg-secondary">
                                    <img src={booking.hotelImage} alt={booking.hotelName} className="h-full w-full object-cover" />
                                </div>
                                <div className="flex-1 flex flex-col justify-between">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-bold text-lg">{booking.hotelName}</h3>
                                            <div className="flex items-center text-sm text-muted-foreground mt-1">
                                                <Calendar className="h-4 w-4 mr-1" />
                                                {booking.checkIn} - {booking.checkOut}
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${booking.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                                {booking.status}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex justify-between items-end mt-4">
                                        <div className="text-lg font-bold">${booking.totalPrice}</div>
                                        {booking.status === 'confirmed' && (
                                            <Button variant="destructive" size="sm" onClick={() => cancelBooking(booking.id)}>
                                                <XCircle className="h-4 w-4 mr-2" /> Cancel
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-10 bg-secondary/20 rounded-lg">
                        <p className="text-muted-foreground">You have no upcoming bookings.</p>
                        <Button variant="link" onClick={() => router.push('/search')}>Find a hotel</Button>
                    </div>
                )}

                <h2 className="text-xl font-bold border-b pb-2 mt-12">My Wishlist</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {wishlistedHotels.map((hotel) => (
                        <HotelCard key={hotel.id} hotel={hotel} />
                    ))}
                    {wishlistedHotels.length === 0 && (
                        <div className="col-span-full text-center py-10">
                            <p className="text-muted-foreground">Your wishlist is empty.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
