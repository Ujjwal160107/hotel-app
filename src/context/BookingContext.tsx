'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Booking, Hotel } from '@/types';
import { useAuth } from './AuthContext';

type BookingContextType = {
    bookings: Booking[];
    wishlist: number[];
    addBooking: (booking: Omit<Booking, 'id' | 'status' | 'dateBooked'>) => void;
    cancelBooking: (id: string) => void;
    toggleWishlist: (hotelId: number) => void;
    isWishlisted: (hotelId: number) => boolean;
};

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
    const { user } = useAuth();
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [wishlist, setWishlist] = useState<number[]>([]);

    // Load data from local storage on mount
    useEffect(() => {
        const storedBookings = localStorage.getItem('hotel_bookings');
        const storedWishlist = localStorage.getItem('hotel_wishlist');
        if (storedBookings) setBookings(JSON.parse(storedBookings));
        if (storedWishlist) setWishlist(JSON.parse(storedWishlist));
    }, []);

    // Save to local storage whenever data changes
    useEffect(() => {
        localStorage.setItem('hotel_bookings', JSON.stringify(bookings));
        localStorage.setItem('hotel_wishlist', JSON.stringify(wishlist));
    }, [bookings, wishlist]);

    const addBooking = (bookingData: Omit<Booking, 'id' | 'status' | 'dateBooked'>) => {
        const newBooking: Booking = {
            ...bookingData,
            id: Math.random().toString(36).substr(2, 9),
            status: 'confirmed',
            dateBooked: new Date().toISOString(),
        };
        setBookings((prev) => [newBooking, ...prev]);
    };

    const cancelBooking = (id: string) => {
        setBookings((prev) =>
            prev.map((b) => (b.id === id ? { ...b, status: 'cancelled' } : b))
        );
    };

    const toggleWishlist = (hotelId: number) => {
        setWishlist((prev) =>
            prev.includes(hotelId)
                ? prev.filter((id) => id !== hotelId)
                : [...prev, hotelId]
        );
    };

    const isWishlisted = (hotelId: number) => wishlist.includes(hotelId);

    return (
        <BookingContext.Provider
            value={{ bookings, wishlist, addBooking, cancelBooking, toggleWishlist, isWishlisted }}
        >
            {children}
        </BookingContext.Provider>
    );
}

export function useBooking() {
    const context = useContext(BookingContext);
    if (context === undefined) {
        throw new Error('useBooking must be used within a BookingProvider');
    }
    return context;
}
