export type Hotel = {
    id: number;
    name: string;
    location: string;
    price: number;
    rating: number;
    reviews: number;
    apiPrice: number;
    taxes: number;
    image: string;
    images: string[];
    amenities: string[];
    type: string;
    description: string;
    coordinates: {
        lat: number;
        lng: number;
    };
    rooms?: Room[];
};

export type Room = {
    id: string;
    name: string;
    price: number;
    capacity: number;
    bed: string;
    size: string;
    image: string;
};

export type User = {
    id: number;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    gender: string;
    image: string;
    token: string;
};

export type Booking = {
    id: string;
    hotelId: number;
    hotelName: string;
    hotelImage: string;
    checkIn: string;
    checkOut: string;
    guests: number;
    totalPrice: number;
    status: 'confirmed' | 'cancelled';
    dateBooked: string;
};
