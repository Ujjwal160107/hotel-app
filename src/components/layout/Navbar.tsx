'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { useBooking } from '@/context/BookingContext';
import { Moon, Sun, User, Menu, LogOut, Heart } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

export function Navbar() {
    const { user, logout } = useAuth();
    const { theme, setTheme } = useTheme();
    const { wishlist } = useBooking();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    const navLinks = [
        { href: '/', label: 'Home' },
        { href: '/search', label: 'Explore' },
    ];

    const isActive = (path: string) => pathname === path;

    return (
        <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between px-4 md:px-6">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
                    <span>HotelVista</span>
                </Link>


                <div className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-primary",
                                isActive(link.href) ? "text-primary" : "text-muted-foreground"
                            )}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div className="hidden md:flex items-center gap-4">
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-full hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
                        aria-label="Toggle theme"
                    >
                        {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                    </button>

                    {user ? (
                        <div className="flex items-center gap-4">
                            <Link href="/profile" className="flex items-center gap-2 text-sm font-medium hover:text-primary">
                                <User className="h-4 w-4" />
                                <span>My Bookings</span>
                            </Link>

                            <Link href="/profile" className="relative p-2 hover:text-primary">
                                <Heart className="h-5 w-5" />
                                {wishlist.length > 0 && (
                                    <span className="absolute top-0 right-0 h-4 w-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center">
                                        {wishlist.length}
                                    </span>
                                )}
                            </Link>
                            <button
                                onClick={logout}
                                className="flex items-center gap-2 text-sm font-medium hover:text-destructive transition-colors cursor-pointer"
                            >
                                <LogOut className="h-4 w-4" />
                                <span>Logout</span>
                            </button>
                            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                                <img src={user.image} alt={user.username} className="h-full w-full rounded-full object-cover" />
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Link href="/login">
                                <button className="px-4 py-2 text-sm font-medium hover:text-primary transition-colors cursor-pointer">
                                    Log In
                                </button>
                            </Link>
                            <Link href="/login?mode=signup">
                                <button className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors cursor-pointer">
                                    Sign Up
                                </button>
                            </Link>
                        </div>
                    )}
                </div>


                <button
                    className="md:hidden p-2"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <Menu className="h-6 w-6" />
                </button>
            </div>


            {isMenuOpen && (
                <div className="md:hidden border-t p-4 space-y-4 bg-background">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="block text-sm font-medium"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <div className="flex items-center justify-between pt-4 border-t">
                        <button onClick={toggleTheme} className="flex items-center gap-2 cursor-pointer">
                            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                            <span>Theme</span>
                        </button>
                    </div>
                    {user ? (
                        <div className="flex flex-col gap-2 pt-2">
                            <Link href="/profile" onClick={() => setIsMenuOpen(false)}>My Profile</Link>
                            <button onClick={logout} className="text-left text-destructive">Logout</button>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-2 pt-2">
                            <Link href="/login" onClick={() => setIsMenuOpen(false)}>Log In</Link>
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
}
