'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/context/AuthContext';
import { useBooking } from '@/context/BookingContext';
import { Hotel } from '@/types';
import { X, CheckCircle, CreditCard, Calendar } from 'lucide-react';
import { useRouter } from 'next/navigation';

type BookingModalProps = {
    hotel: Hotel;
    isOpen: boolean;
    onClose: () => void;
    checkIn: string;
    checkOut: string;
    guests: number;
    totalPrice: number;
};

export function BookingModal({
    hotel,
    isOpen,
    onClose,
    checkIn,
    checkOut,
    guests,
    totalPrice,
}: BookingModalProps) {
    const { user } = useAuth();
    const { addBooking } = useBooking();
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [guestName, setGuestName] = useState(user ? `${user.firstName} ${user.lastName}` : '');
    const [email, setEmail] = useState(user?.email || '');
    const [phone, setPhone] = useState('');

    if (!isOpen) return null;

    const handleBooking = () => {
        addBooking({
            hotelId: hotel.id,
            hotelName: hotel.name,
            hotelImage: hotel.image,
            checkIn: checkIn || new Date().toISOString().split('T')[0],
            checkOut: checkOut || new Date(Date.now() + 86400000).toISOString().split('T')[0],
            guests: guests || 2,
            totalPrice: totalPrice || hotel.price,
        });
        setStep(3);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-background rounded-lg shadow-lg w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="text-lg font-bold">
                        {step === 1 && "Guest Details"}
                        {step === 2 && "Payment"}
                        {step === 3 && "Booking Confirmed"}
                    </h2>
                    <button onClick={onClose}><X className="h-5 w-5" /></button>
                </div>

                <div className="p-6">
                    {step === 1 && (
                        <div className="space-y-4">
                            <div>
                                <label className="text-sm font-medium">Full Name</label>
                                <Input value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder="John Doe" />
                            </div>
                            <div>
                                <label className="text-sm font-medium">Email Address</label>
                                <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="john@example.com" />
                            </div>
                            <div>
                                <label className="text-sm font-medium">Phone Number</label>
                                <Input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" placeholder="+1 234 567 890" />
                            </div>
                            <Button className="w-full mt-4" onClick={() => setStep(2)}>Continue to Payment</Button>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-4">
                            <div className="bg-secondary/50 p-4 rounded-lg space-y-2 mb-4">
                                <div className="flex justify-between text-sm"><span>Total Amount</span><span className="font-bold">${totalPrice || hotel.price}</span></div>
                                <div className="flex justify-between text-sm"><span>Check-in</span><span>{checkIn || 'Today'}</span></div>
                                <div className="flex justify-between text-sm"><span>Guests</span><span>{guests || 2}</span></div>
                            </div>

                            <div className="border p-4 rounded-lg flex items-center gap-3 cursor-pointer ring-2 ring-primary bg-primary/5">
                                <CreditCard className="h-5 w-5 text-primary" />
                                <div>
                                    <p className="text-sm font-bold">Credit Card</p>
                                    <p className="text-xs text-muted-foreground">Mock payment (no charge)</p>
                                </div>
                            </div>

                            <Button className="w-full mt-4" onClick={handleBooking}>Confirm Booking</Button>
                            <Button variant="ghost" className="w-full" onClick={() => setStep(1)}>Back</Button>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="text-center space-y-4 py-4">
                            <div className="h-16 w-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto text-green-600 dark:text-green-400">
                                <CheckCircle className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-bold">Booking Successful!</h3>
                            <p className="text-muted-foreground text-sm">Your reservation at {hotel.name} has been confirmed. A confirmation email has been sent to {email}.</p>
                            <div className="flex gap-3 pt-4">
                                <Button variant="outline" className="flex-1" onClick={() => router.push('/')}>Home</Button>
                                <Button className="flex-1" onClick={() => router.push('/profile')}>View My Bookings</Button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
