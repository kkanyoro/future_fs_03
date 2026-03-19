import Link from 'next/link';
import { Mail } from 'lucide-react';
import { SiFacebook, SiInstagram, SiX, SiTiktok, SiWhatsapp } from 'react-icons/si';

export default function Footer() {
    // Standard WhatsApp message
    const waMessage = encodeURIComponent("Hi Edgewalk!");
    const waLink = `https://wa.me/254728066915?text=${waMessage}`;

    return (
        <footer className="bg-edge-base border-t border-edge-base pt-12 pb-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    {/* Brand Mission */}
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="group flex items-center gap-1">
                            <span className="font-heading text-2xl font-black tracking-tighter text-edge-charcoal">
                                EDGE<span className="text-edge-primary transition-colors group-hover:text-edge-secondary">WALK</span>
                            </span>
                        </Link>
                        <p className="text-edge-charcoal/80 text-lg font-medium italic mb-6">
                            "Redefine your style, own your walk"
                        </p>

                        {/* Social Icons */}
                        <div className="flex gap-5">
                            <Link href="https://www.instagram.com/edgewalkofficial" target="_blank" className="text-edge-charcoal hover:text-edge-primary transition-colors">
                                <SiInstagram size={22} />
                            </Link>
                            <Link href="https://www.tiktok.com/@edgewalkofficial" target="_blank" className="text-edge-charcoal hover:text-edge-primary transition-colors">
                                <SiTiktok size={22} />
                            </Link>
                            <Link href="https://facebook.com/edgewalkofficial" target="_blank" className="text-edge-charcoal hover:text-edge-primary transition-colors">
                                <SiFacebook size={22} />
                            </Link>
                            <Link href="#" className="text-edge-charcoal hover:text-edge-primary transition-colors">
                                <SiX size={20} />
                            </Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-heading font-bold uppercase tracking-widest text-sm mb-4 text-edge-secondary">Shop</h4>
                        <ul className="space-y-3 text-sm font-medium text-edge-charcoal/70">
                            <li><Link href="/catalog?type=Sneaker" className="hover:text-edge-primary transition-colors">Sneakers</Link></li>
                            <li><Link href="/catalog?type=Formal" className="hover:text-edge-primary transition-colors">Formal Collection</Link></li>
                            <li><Link href="/catalog" className="hover:text-edge-primary transition-colors">New Arrivals</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="font-heading font-bold uppercase tracking-widest text-sm mb-4 text-edge-secondary">Support</h4>
                        <ul className="space-y-3 text-sm font-medium text-edge-charcoal/70">
                            <li><Link href="#" className="hover:text-edge-primary transition-colors">Shipping Policy</Link></li>
                            <li><Link href="#" className="hover:text-edge-primary transition-colors">Track Order</Link></li>
                            {/* WhatsApp Link for Contact Us */}
                            <li>
                                <Link href={waLink} target="_blank" className="hover:text-edge-primary transition-colors">
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-edge-base/50 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-6 text-edge-secondary">
                        <Link href="mailto:edgewalk24@gmail.com" className="flex items-center gap-2 hover:text-edge-primary transition-colors">
                            <Mail size={20} />
                            <span className="text-md font-bold">edgewalk24@gmail.com</span>
                        </Link>
                        {/* WhatsApp Phone Number Link */}
                        <Link href={waLink} target="_blank" className="flex items-center gap-2 hover:text-edge-primary transition-colors">
                            <SiWhatsapp size={20} />
                            <span className="text-md font-bold">0728066915</span>
                        </Link>
                    </div>
                    <p className="text-[10px] font-bold text-edge-charcoal/50 uppercase tracking-widest">
                        © 2026 EDGEWALK. All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}