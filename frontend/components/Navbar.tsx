"use client";
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useState, useEffect } from 'react';
import SearchBar from './SearchBar';

export default function Navbar() {
    const { cart, setIsCartOpen } = useCart();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    // Prevent scrolling when mobile menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isMenuOpen]);

    return (
        <>
            {/* CLICK-OUTSIDE BACKDROP */}
            {isMenuOpen && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[55] md:hidden transition-opacity duration-300"
                    onClick={() => setIsMenuOpen(false)}
                />
            )}

            <nav className="sticky top-0 z-[60] w-full border-b border-edge-base bg-edge-base/90">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

                    {/* Logo Section */}
                    <Link href="/" className="flex flex-col transition-transform hover:scale-105 active:scale-95">
                        <Image
                            src="/edgewalk.png"
                            alt="Edge Walk"
                            width={50}
                            height={50}
                            className="rounded-full object-contain shadow-sm border border-edge-base"
                            priority
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden space-x-8 md:flex">
                        <Link href="/catalog?type=Sneaker" className="text-sm font-bold uppercase tracking-widest text-edge-charcoal hover:text-edge-primary transition-colors">
                            Sneakers
                        </Link>
                        <Link href="/catalog?type=Formal" className="text-sm font-bold uppercase tracking-widest text-edge-charcoal hover:text-edge-primary transition-colors">
                            Formal
                        </Link>
                        <Link href="/about" className="text-sm font-bold uppercase tracking-widest text-edge-charcoal hover:text-edge-primary transition-colors">
                            Our Story
                        </Link>
                    </div>

                    {/* Action Icons */}
                    <div className="flex items-center gap-2 sm:gap-4">
                        <div className="hidden sm:block">
                            <SearchBar />
                        </div>

                        {/* CART BUTTON */}
                        <button
                            onClick={() => setIsCartOpen(true)}
                            className="relative rounded-full p-2 text-edge-charcoal hover:bg-white/50 transition-colors"
                        >
                            <ShoppingCart className="h-5 w-5" />
                            {totalItems > 0 && (
                                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-edge-secondary text-[10px] font-bold text-white">
                                    {totalItems}
                                </span>
                            )}
                        </button>

                        {/* MOBILE MENU TOGGLE */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="block rounded-md p-2 md:hidden hover:bg-white/50 transition-colors"
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* 2. MOBILE MENU OVERLAY */}
                <div className={`fixed top-0 right-0 h-full w-[80%] max-w-sm bg-edge-base shadow-2xl z-[70] transition-transform duration-300 md:hidden ${isMenuOpen ? "translate-x-0" : "translate-x-full invisible"
                    }`}>
                    <div className="flex flex-col h-full">
                        {/* Menu Header with Close Button inside */}
                        <div className="flex justify-between items-center p-6 border-b border-edge-base">
                            <span className="font-heading text-lg font-black italic uppercase tracking-tighter">Menu</span>
                            <button onClick={() => setIsMenuOpen(false)} className="p-2">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="flex flex-col p-8 space-y-8 flex-1">
                            {/* Mobile Search */}
                            <div className="sm:hidden pb-4">
                                <SearchBar onSearch={() => setIsMenuOpen(false)} />
                            </div>

                            <nav className="flex flex-col space-y-6">
                                <Link
                                    href="/catalog?type=Sneaker"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-2xl font-black uppercase italic tracking-tighter text-edge-charcoal hover:text-edge-primary"
                                >
                                    Sneakers
                                </Link>
                                <Link
                                    href="/catalog?type=Formal"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-2xl font-black uppercase italic tracking-tighter text-edge-charcoal hover:text-edge-secondary"
                                >
                                    Formal Collection
                                </Link>
                                <Link
                                    href="/catalog"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-2xl font-black uppercase italic tracking-tighter text-edge-charcoal hover:text-edge-primary"
                                >
                                    Shop All
                                </Link>
                                <Link
                                    href="/about"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-2xl font-black uppercase italic tracking-tighter text-edge-charcoal hover:text-edge-secondary"
                                >
                                    Our Story
                                </Link>
                            </nav>
                        </div>

                        {/* Menu Footer */}
                        <div className="p-8 border-t border-edge-base bg-edge-base/20">
                            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-edge-charcoal/30">
                                Redefine your style, own your walk.
                            </p>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
}