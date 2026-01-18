import { SearchForm } from '@/components/features/SearchForm';
import { HotelCard } from '@/components/features/HotelCard';
import { hotels } from '@/data/hotels';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Home() {
  const featuredHotels = hotels.slice(0, 4);

  return (
    <div className="flex flex-col pb-20">

      <section className="relative h-[85vh] md:h-[70vh] w-full flex flex-col items-center justify-center p-4">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="Hero Background"
            className="w-full h-full object-cover brightness-[0.6]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-80" />
        </div>

        <div className="relative z-10 w-full max-w-5xl text-center space-y-6 mb-12 animate-in fade-in slide-in-from-bottom-5 duration-700">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight drop-shadow-md">
            Find Your Next <br />
            <span className="text-white">Perfect Stay</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto drop-shadow-sm">
            Discover thousands of luxury hotels, resorts, and apartments at the best prices.
          </p>
        </div>

        <div className="relative z-10 w-full animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200">
          <SearchForm />
        </div>
      </section>


      <section className="container px-4 py-16 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Featured Destinations</h2>
            <p className="text-muted-foreground mt-2">Curated selection of top-rated properties</p>
          </div>
          <Link href="/search">
            <Button variant="outline">View All</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredHotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      </section>


      <section className="bg-secondary/30 py-16">
        <div className="container px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6 space-y-3">
            <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
            </div>
            <h3 className="font-bold text-lg">Best Price Guarantee</h3>
            <p className="text-sm text-muted-foreground">We match any price you find online to ensure you get the best deal.</p>
          </div>
          <div className="p-6 space-y-3">
            <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" /></svg>
            </div>
            <h3 className="font-bold text-lg">Instant Booking</h3>
            <p className="text-sm text-muted-foreground">Secure your reservation instantly with our hassle-free booking process.</p>
          </div>
          <div className="p-6 space-y-3">
            <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" /></svg>
            </div>
            <h3 className="font-bold text-lg">24/7 Support</h3>
            <p className="text-sm text-muted-foreground">Our dedicated team is here to assist you anytime, anywhere.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
