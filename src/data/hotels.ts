import { Hotel, Room } from '@/types';

const standardRooms: Room[] = [
  {
    id: 'r1',
    name: "Standard King Room",
    price: 0,
    capacity: 2,
    bed: "1 King Bed",
    size: "30m²",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"
  },
  {
    id: 'r2',
    name: "Deluxe Ocean View",
    price: 50,
    capacity: 2,
    bed: "1 King Bed",
    size: "35m²",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80"
  },
  {
    id: 'r3',
    name: "Family Suite",
    price: 120,
    capacity: 4,
    bed: "2 Queen Beds",
    size: "50m²",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80"
  }
];

export const hotels: Hotel[] = [
  {
    id: 1,
    name: "The Grand Budapest Hotel",
    location: "Budapest, Hungary",
    price: 250,
    rating: 4.8,
    reviews: 1240,
    apiPrice: 200,
    taxes: 50,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1025&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80"
    ],
    amenities: ["WiFi", "Pool", "Spa", "Bar"],
    type: "Hotel",
    description: "A famous European hotel known for its exceptional service and distinct architecture.",
    coordinates: { lat: 47.4979, lng: 19.0402 },
    rooms: standardRooms
  },
  {
    id: 2,
    name: "Ocean View Resort",
    location: "Maldives",
    price: 450,
    rating: 4.9,
    reviews: 850,
    apiPrice: 380,
    taxes: 70,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
    images: [
      "https://images.unsplash.com/photo-1439066615861-d1fb8bc3a45a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80"
    ],
    amenities: ["WiFi", "Pool", "Beach Access", "Gym"],
    type: "Resort",
    description: "Experience luxury living in our overwater bungalows with direct access to the ocean.",
    coordinates: { lat: 3.2028, lng: 73.2207 },
    rooms: standardRooms
  },
  {
    id: 3,
    name: "Urban Loft Apartments",
    location: "New York, USA",
    price: 180,
    rating: 4.5,
    reviews: 420,
    apiPrice: 150,
    taxes: 30,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80"
    ],
    amenities: ["WiFi", "Kitchen", "City View"],
    type: "Apartment",
    description: "Modern apartments in the heart of the city, perfect for business travelers and tourists.",
    coordinates: { lat: 40.7128, lng: -74.0060 },
    rooms: standardRooms
  },
  {
    id: 4,
    name: "Mountain Retreat",
    location: "Aspen, USA",
    price: 320,
    rating: 4.7,
    reviews: 600,
    apiPrice: 280,
    taxes: 40,
    image: "https://images.unsplash.com/photo-1519643381401-22c77e60520e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
    images: ["https://images.unsplash.com/photo-1519643381401-22c77e60520e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"],
    amenities: ["WiFi", "Fireplace", "Parking", "Skiing"],
    type: "Resort",
    description: "Cozy cabins with breathtaking mountain views and easy access to ski slopes.",
    coordinates: { lat: 39.1911, lng: -106.8175 },
    rooms: standardRooms
  },
  {
    id: 5,
    name: "City Center Inn",
    location: "London, UK",
    price: 120,
    rating: 4.2,
    reviews: 310,
    apiPrice: 100,
    taxes: 20,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=1632&q=80",
    images: ["https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=1632&q=80"],
    amenities: ["WiFi", "Breakfast", "AC"],
    type: "Hotel",
    description: "Affordable and convenient accommodation in central London.",
    coordinates: { lat: 51.5074, lng: -0.1278 },
    rooms: standardRooms
  },
  {
    id: 6,
    name: "Luxury Plaza Hotel",
    location: "Paris, France",
    price: 380,
    rating: 4.6,
    reviews: 980,
    apiPrice: 320,
    taxes: 60,
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
    images: ["https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"],
    amenities: ["WiFi", "Spa", "Pool", "Bar"],
    type: "Hotel",
    description: "Elegant hotel steps away from the Eiffel Tower.",
    coordinates: { lat: 48.8566, lng: 2.3522 },
    rooms: standardRooms
  },
  {
    id: 7,
    name: "Sunset Beach Bungalow",
    location: "Bali, Indonesia",
    price: 150,
    rating: 4.8,
    reviews: 540,
    apiPrice: 130,
    taxes: 20,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1038&q=80",
    images: ["https://images.unsplash.com/photo-1537996194471-e657df975ab4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1038&q=80"],
    amenities: ["WiFi", "Beach Access", "Pool"],
    type: "Resort",
    description: "Relaxing bungalows with private beach access and stunning sunsets.",
    coordinates: { lat: -8.4095, lng: 115.1889 },
    rooms: standardRooms
  },
  {
    id: 8,
    name: "Tokyo Tower View",
    location: "Tokyo, Japan",
    price: 220,
    rating: 4.5,
    reviews: 700,
    apiPrice: 190,
    taxes: 30,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
    images: ["https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"],
    amenities: ["WiFi", "AC", "Restaurant"],
    type: "Hotel",
    description: "Modern rooms with views of the iconic Tokyo Tower.",
    coordinates: { lat: 35.6586, lng: 139.7454 },
    rooms: standardRooms
  }
];

export const amenitiesList = [
  { name: "WiFi", icon: "Wifi" },
  { name: "Pool", icon: "Waves" },
  { name: "Parking", icon: "Car" },
  { name: "AC", icon: "Wind" },
  { name: "Gym", icon: "Dumbbell" },
  { name: "Spa", icon: "Sparkles" },
  { name: "Bar", icon: "Wine" },
  { name: "Beach Access", icon: "Umbrella" },
  { name: "Kitchen", icon: "Utensils" },
  { name: "City View", icon: "Building" },
  { name: "Fireplace", icon: "Flame" },
  { name: "Skiing", icon: "Snowflake" },
  { name: "Breakfast", icon: "Coffee" },
  { name: "Restaurant", icon: "UtensilsCrossed" }
];
