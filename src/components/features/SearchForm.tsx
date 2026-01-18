'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Calendar, Users } from 'lucide-react';
import { format } from 'date-fns';

export function SearchForm() {
    const router = useRouter();
    const [location, setLocation] = useState('');
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [guests, setGuests] = useState(1);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (location) params.set('location', location);
        if (checkIn) params.set('checkIn', checkIn);
        if (checkOut) params.set('checkOut', checkOut);
        params.set('guests', guests.toString());

        router.push(`/search?${params.toString()}`);
    };

    return (
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 p-4 bg-background/90 backdrop-blur-md rounded-xl shadow-lg border max-w-4xl w-full mx-auto">
            <div className="flex-1 relative">
                <label htmlFor="location" className="text-xs font-semibold uppercase text-muted-foreground ml-1 mb-1 block">Where</label>
                <div className="relative">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        id="location"
                        placeholder="Search destinations"
                        className="pl-9"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex-1">
                <label htmlFor="dates" className="text-xs font-semibold uppercase text-muted-foreground ml-1 mb-1 block">Dates</label>
                <div className="flex gap-2">
                    <div className="relative flex-1">
                        <Input
                            type="date"
                            value={checkIn}
                            onChange={(e) => setCheckIn(e.target.value)}
                            className="w-full"
                            min={new Date().toISOString().split('T')[0]}
                        />
                    </div>
                    <div className="relative flex-1">
                        <Input
                            type="date"
                            value={checkOut}
                            onChange={(e) => setCheckOut(e.target.value)}
                            className="w-full"
                            min={checkIn || new Date().toISOString().split('T')[0]}
                        />
                    </div>
                </div>
            </div>

            <div className="w-full md:w-32">
                <label htmlFor="guests" className="text-xs font-semibold uppercase text-muted-foreground ml-1 mb-1 block">Guests</label>
                <div className="relative">
                    <Users className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        id="guests"
                        type="number"
                        min={1}
                        max={10}
                        className="pl-9"
                        value={guests}
                        onChange={(e) => setGuests(parseInt(e.target.value))}
                    />
                </div>
            </div>

            <div className="flex items-end">
                <Button type="submit" size="lg" className="w-full md:w-auto h-10 mt-1">
                    Search
                </Button>
            </div>
        </form>
    );
}
