import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Footprints, ShieldCheck, Zap } from 'lucide-react';

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative py-20 bg-edge-charcoal overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-edge-primary/10 blur-[120px] rounded-full" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <h1 className="font-heading text-5xl md:text-7xl font-black text-white italic uppercase leading-none mb-6">
                        Our <span className="text-edge-primary">Story</span>
                    </h1>
                    <p className="text-white/60 text-lg md:text-xl max-w-2xl font-medium leading-relaxed">
                        Edge Walk wasn't born in a boardroom. It was born on the pavement between the hustle of campus life and the ambition of the professional world.
                    </p>
                </div>
            </section>

            {/* The Mission Grid */}
            <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white relative">
                {/* Background Decorative Accent */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-edge-secondary/5 blur-[100px] rounded-full pointer-events-none" />

                <div className="grid grid-cols-1 lg:grid-cols-[1fr,2fr] gap-16 items-center">

                    {/* CIRCULAR LOGO */}
                    <div className="flex justify-center lg:justify-center items-center order-first lg:order-none">
                        <div className="relative w-60 h-60 sm:w-80 sm:h-80 rounded-full overflow-hidden border border-edge-base shadow-2xl bg-white p-2 transition-transform duration-500 md:hover:scale-105">
                            {/* Subtle Inner Glow */}
                            <div className="absolute inset-0 bg-edge-primary/5 rounded-full" />
                            <Image
                                src="/edgewalk.png"
                                alt="Edge Walk"
                                fill
                                className="object-contain p-6 relative z-10 transition-all duration-700 grayscale-0 md:grayscale md:hover:grayscale-0"
                            />
                        </div>
                    </div>

                    {/* Mission Text */}
                    <div className="space-y-8 max-w-2xl">
                        <div className="space-y-2">
                            <h2 className="font-heading text-4xl font-black text-edge-charcoal uppercase italic tracking-tighter leading-none">
                                Redefine Your Style
                            </h2>
                            <div className="h-1.5 w-24 bg-edge-secondary" />
                        </div>

                        <p className="text-edge-charcoal/80 text-lg leading-relaxed font-medium">
                            We noticed a gap. You either had high-performance sneakers that looked out of place in a meeting, or formal shoes that killed your feet by midday.
                        </p>

                        <p className="text-edge-charcoal/80 text-lg leading-relaxed font-medium">
                            <strong className="text-edge-charcoal">Edge Walk</strong> bridges that gap. We curate footwear that carries the energy of athletic wear with the refined silhouette of classic formal styles.
                        </p>

                        {/* Values Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-edge-base">
                            <div className="space-y-3 flex items-center gap-3">
                                <Zap className="text-edge-primary shrink-0" size={24} />
                                <h4 className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/60">Performance</h4>
                            </div>
                            <div className="space-y-3 flex items-center gap-3">
                                <ShieldCheck className="text-edge-secondary shrink-0" size={24} />
                                <h4 className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/60">Authenticity</h4>
                            </div>
                            <div className="space-y-3 flex items-center gap-3">
                                <Footprints className="text-edge-charcoal shrink-0" size={24} />
                                <h4 className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/60">Comfort</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-edge-base/30 py-20 border-y border-edge-base">
                <div className="max-w-4xl mx-auto text-center px-4">
                    <h2 className="font-heading text-3xl md:text-5xl font-black text-edge-charcoal uppercase italic mb-8">
                        Ready to own your walk?
                    </h2>
                    <Link href="/catalog" className="btn-primary inline-flex items-center gap-3 px-12 py-5 text-sm tracking-[0.2em]">
                        Browse the Collection <ArrowRight size={20} />
                    </Link>
                </div>
            </section>
        </div>
    );
}