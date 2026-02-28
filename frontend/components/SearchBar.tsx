"use client";
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface SearchBarProps {
    onSearch?: () => void; // Callback to close the menu
}

export default function SearchBar({ onSearch }: SearchBarProps) {
    const router = useRouter();
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState<any[]>([]);
    const [allProducts, setAllProducts] = useState<any[]>([]);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const fetchProducts = async () => {
            const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            try {
                const res = await fetch(`${baseUrl}/products`);
                const data = await res.json();
                setAllProducts(data);
            } catch (err) {
                console.error("Search fetch error", err);
            }
        };
        fetchProducts();
    }, []);

    useEffect(() => {
        if (query.length > 1) {
            const matches = allProducts.filter(p =>
                p.name.toLowerCase().includes(query.toLowerCase())
            ).slice(0, 5);
            setSuggestions(matches);
        } else {
            setSuggestions([]);
        }
    }, [query, allProducts]);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setSuggestions([]);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSearchSubmit = async (e: React.SyntheticEvent) => {
        if (e) e.preventDefault();
        if (query) {
            router.push(`/catalog?search=${encodeURIComponent(query)}`);
            setSuggestions([]);
            setQuery(''); // Clear query after search
            if (onSearch) onSearch(); // Trigger the close menu callback
        }
    };

    return (
        <div className="relative w-full max-w-[300px]" ref={dropdownRef}>
            <form onSubmit={handleSearchSubmit} className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-edge-charcoal/30" size={16} />
                <input
                    type="text"
                    placeholder="Search shoes..."
                    className="w-full bg-edge-base/50 border border-edge-base rounded-full py-2 pl-10 pr-10 text-xs font-medium focus:outline-none focus:border-edge-primary focus:bg-white transition-all"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                {query && (
                    <button type="button" onClick={() => { setQuery(''); setSuggestions([]); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-edge-charcoal/30">
                        <X size={14} />
                    </button>
                )}
            </form>

            {suggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-edge-base rounded-edge shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2">
                    <div className="p-2 border-b border-edge-base bg-edge-base/20">
                        <span className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/40">Suggested Shoes</span>
                    </div>
                    {suggestions.map((product) => (
                        <Link
                            key={product.id}
                            href={`/product/${product.id}`}
                            onClick={() => {
                                setQuery('');
                                setSuggestions([]);
                                if (onSearch) onSearch(); // Close menu on suggestion click
                            }}
                            className="flex items-center gap-3 p-3 hover:bg-edge-base transition-colors group"
                        >
                            <div className="relative w-10 h-10 rounded-sm overflow-hidden bg-edge-base border border-edge-base">
                                <Image src={product.image_url || '/edgewalk.png'} alt={product.name} fill className="object-cover" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-edge-charcoal group-hover:text-edge-primary transition-colors">{product.name}</p>
                                <p className="text-[10px] font-black text-edge-charcoal/40 uppercase tracking-tighter">KES {product.price.toLocaleString()}</p>
                            </div>
                        </Link>
                    ))}
                    <button
                        onClick={handleSearchSubmit}
                        className="w-full p-2 text-center text-[10px] font-black uppercase tracking-widest bg-edge-charcoal text-white hover:bg-edge-primary transition-colors"
                    >
                        See all results
                    </button>
                </div>
            )}
        </div>
    );
}