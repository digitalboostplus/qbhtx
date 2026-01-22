'use client';

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Clock, Sparkles, Star, ChevronRight, Phone, Calendar } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import servicesData from "../../qbhtx-services.json";

interface ServiceItem {
    name: string;
    description?: string;
    price: number;
    duration_minutes: number;
    note?: string;
    restriction?: string;
    sessions?: string;
}

interface ServiceCategory {
    category: string;
    items: ServiceItem[];
}

interface ServicesData {
    business_name: string;
    services: ServiceCategory[];
}

const data = servicesData as ServicesData;

export default function ServicesPage() {
    const [activeCategory, setActiveCategory] = useState(data.services[0].category);
    const [isScrolled, setIsScrolled] = useState(false);
    const categoryRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);

            // Update active category based on scroll position
            const scrollPosition = window.scrollY + 200;
            for (const category of data.services) {
                const element = categoryRefs.current[category.category];
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveCategory(category.category);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToCategory = (category: string) => {
        const element = categoryRefs.current[category];
        if (element) {
            const navHeight = 160; // Approximate height of sticky navs
            window.scrollTo({
                top: element.offsetTop - navHeight,
                behavior: 'smooth'
            });
        }
    };

    return (
        <div className="min-h-screen bg-[#FFFDF9] font-sans text-[#1A1A1A] selection:bg-[#D4AF37]/20">
            {/* Top Navigation */}
            <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
                <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                    <Link href="/" className="flex items-center text-[#D4AF37] hover:text-[#AA8C2C] transition-colors group">
                        <div className="w-10 h-10 rounded-full border border-[#D4AF37]/30 flex items-center justify-center mr-3 group-hover:bg-[#D4AF37] group-hover:text-white transition-all duration-300">
                            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        </div>
                        <span className="font-serif tracking-[0.2em] text-xs uppercase font-bold">Return</span>
                    </Link>
                    <h1 className="font-serif text-2xl font-bold tracking-[0.3em] text-[#D4AF37] absolute left-1/2 -translate-x-1/2 hidden md:block">
                        QUEEN BEAUTY HTX
                    </h1>
                    <button className="bg-[#1A1A1A] text-white px-8 py-2.5 rounded-full font-serif text-xs tracking-widest hover:bg-[#D4AF37] transition-all duration-500 shadow-lg hover:shadow-[#D4AF37]/20 uppercase">
                        Book Appointment
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/spa_interior.png"
                        alt="Luxury Spa Interior"
                        fill
                        className="object-cover scale-110"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-[#FFFDF9]" />
                </div>
                <div className="relative z-10 text-center text-white px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                    >
                        <span className="inline-block px-4 py-1 border border-white/30 backdrop-blur-sm rounded-full text-[10px] tracking-[0.4em] uppercase mb-6">The Royal Menu</span>
                        <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold mb-6 text-white drop-shadow-2xl">
                            Curated <span className="italic font-light block md:inline">Elegance</span>
                        </h1>
                        <p className="text-lg md:text-xl font-light max-w-2xl mx-auto text-white/90 tracking-wide">
                            Houston's sanctuary for bespoke skin transformations and luxury wellness treatments.
                        </p>
                    </motion.div>
                </div>
            </header>

            {/* Sticky Category Nav */}
            <div className="sticky top-[72px] md:top-[84px] z-[90] bg-white/80 backdrop-blur-xl border-b border-[#F3E5AB]/30 py-4 overflow-x-auto no-scrollbar">
                <div className="max-w-7xl mx-auto px-6 flex justify-start md:justify-center space-x-2 md:space-x-8">
                    {data.services.map((category) => (
                        <button
                            key={category.category}
                            onClick={() => scrollToCategory(category.category)}
                            className={`whitespace-nowrap px-4 py-2 text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold transition-all duration-300 relative group ${activeCategory === category.category ? 'text-[#D4AF37]' : 'text-gray-400 hover:text-gray-600'
                                }`}
                        >
                            {category.category}
                            {activeCategory === category.category && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#D4AF37]"
                                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                />
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Services Main content */}
            <main className="max-w-7xl mx-auto px-6 py-20">
                <div className="grid lg:grid-cols-12 gap-16">
                    {/* Left side: Images/Decor */}
                    <div className="hidden lg:block lg:col-span-4 space-y-8 sticky top-48 h-fit">
                        <div className="relative h-[300px] w-full rounded-2xl overflow-hidden shadow-2xl skew-y-1">
                            <Image
                                src="/facial_setup.png"
                                alt="Facial Setup"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-black/10" />
                        </div>
                        <div className="bg-[#D4AF37]/5 p-8 rounded-2xl border border-[#D4AF37]/10">
                            <h4 className="font-serif text-xl mb-4 text-[#AA8C2C]">Consultations</h4>
                            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                                Not sure where to start? We offer personalized consultations to create a roadmap for your skin health.
                            </p>
                            <Link href="tel:+17135550123" className="flex items-center text-[#D4AF37] font-bold text-xs tracking-widest uppercase hover:translate-x-2 transition-transform">
                                <Phone className="w-4 h-4 mr-2" /> (713) 555-0123
                            </Link>
                        </div>
                    </div>

                    {/* Right side: Services List */}
                    <div className="lg:col-span-8 space-y-24">
                        {data.services.map((category) => (
                            <section
                                key={category.category}
                                ref={(el) => { if (el) categoryRefs.current[category.category] = el as HTMLDivElement; }}
                                className="scroll-mt-48"
                            >
                                <div className="flex items-center mb-12">
                                    <span className="text-4xl md:text-5xl font-serif text-[#D4AF37]/20 mr-4">0{data.services.indexOf(category) + 1}</span>
                                    <div>
                                        <h2 className="font-serif text-3xl md:text-4xl text-[#1A1A1A] tracking-wider uppercase mb-1">
                                            {category.category}
                                        </h2>
                                        <div className="h-0.5 w-24 bg-gradient-to-r from-[#D4AF37] to-transparent" />
                                    </div>
                                </div>

                                <div className="grid gap-8">
                                    {category.items.map((item, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, x: 20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: idx * 0.05 }}
                                            className="group bg-white p-6 md:p-8 rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 border border-[#F3E5AB]/20 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between"
                                        >
                                            <div className="absolute top-0 left-0 w-1 h-full bg-[#D4AF37] -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />

                                            <div className="flex-grow md:pr-8">
                                                <div className="flex items-center mb-2">
                                                    <h3 className="font-serif text-xl md:text-2xl text-[#1A1A1A] group-hover:text-[#AA8C2C] transition-colors duration-300">
                                                        {item.name}
                                                    </h3>
                                                    {item.sessions && (
                                                        <span className="ml-4 text-[10px] bg-[#F3E5AB]/40 text-[#AA8C2C] px-2 py-0.5 rounded-full font-bold uppercase tracking-tighter">
                                                            {item.sessions} Sessions Recommended
                                                        </span>
                                                    )}
                                                </div>

                                                {item.description && (
                                                    <p className="text-gray-500 text-sm md:text-base mb-4 italic leading-relaxed font-light">
                                                        {item.description}
                                                    </p>
                                                )}

                                                <div className="flex flex-wrap gap-4 items-center">
                                                    <div className="flex items-center text-gray-400 text-[10px] tracking-[0.2em] uppercase font-bold">
                                                        <Clock className="w-3.5 h-3.5 mr-1.5 text-[#D4AF37]" />
                                                        {item.duration_minutes} Minutes
                                                    </div>
                                                    {item.note && (
                                                        <div className="flex items-center text-[#AA8C2C] text-[10px] tracking-[0.1em] font-bold">
                                                            <Star className="w-3.5 h-3.5 mr-1.5 fill-[#AA8C2C]" />
                                                            {item.note}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="mt-6 md:mt-0 flex items-center justify-between md:flex-col md:items-end md:justify-center border-t md:border-t-0 md:border-l border-[#F3E5AB]/30 pt-4 md:pt-0 md:pl-8">
                                                <div className="text-2xl md:text-3xl font-serif text-[#1A1A1A] group-hover:scale-110 transition-transform duration-300">
                                                    ${item.price.toFixed(0)}
                                                </div>
                                                <button className="md:mt-4 flex items-center text-[#D4AF37] text-[10px] font-bold tracking-[0.2em] uppercase group-hover:translate-x-2 transition-transform duration-300">
                                                    Add <ChevronRight className="w-4 h-4 ml-1" />
                                                </button>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </section>
                        ))}
                    </div>
                </div>
            </main>

            {/* Floating Booking Button */}
            <AnimatePresence>
                {isScrolled && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        className="fixed bottom-8 right-8 z-[100]"
                    >
                        <button className="bg-[#D4AF37] text-white p-4 rounded-full shadow-2xl hover:bg-[#AA8C2C] transition-all duration-300 group">
                            <Calendar className="w-6 h-6 group-hover:scale-110 transition-transform" />
                            <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-[#1A1A1A] text-white text-[10px] tracking-[0.2em] uppercase px-4 py-2 rounded-full whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl">
                                Book Now
                            </div>
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Footer */}
            <footer className="bg-[#1A1A1A] text-white py-20 px-6 mt-20">
                <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 text-center md:text-left">
                    <div className="md:col-span-2">
                        <h3 className="font-serif text-3xl text-[#D4AF37] mb-6 tracking-[0.3em]">QUEEN BEAUTY HTX</h3>
                        <p className="text-gray-400 max-w-md leading-relaxed">
                            Providing a million-dollar experience with advanced clinical results and luxurious relaxation.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-serif text-xl mb-6 text-[#F3E5AB]">Connect</h4>
                        <ul className="space-y-4 text-gray-400 text-sm tracking-widest uppercase">
                            <li className="hover:text-[#D4AF37] cursor-pointer transition-colors">Instagram</li>
                            <li className="hover:text-[#D4AF37] cursor-pointer transition-colors">Facebook</li>
                            <li className="hover:text-[#D4AF37] cursor-pointer transition-colors">TikTok</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-serif text-xl mb-6 text-[#F3E5AB]">Visit</h4>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            <li className="leading-relaxed">123 Luxury Lane<br />Houston, TX 77001</li>
                            <li>(713) 555-0123</li>
                        </ul>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 text-center text-gray-600 text-[10px] tracking-[0.2em] uppercase">
                    © {new Date().getFullYear()} Queen Beauty HTX. All rights reserved.
                </div>
            </footer>
        </div>
    );
}

