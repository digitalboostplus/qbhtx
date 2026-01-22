'use client';

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Sparkles, ArrowRight, Star, MapPin, Phone, Instagram, ShieldCheck, Zap, Heart } from "lucide-react";

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Parallax for Hero Text
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div ref={containerRef} className="min-h-screen font-sans bg-[#FFFDF9] overflow-x-hidden selection:bg-[#D4AF37]/20">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <h1 className="font-serif text-2xl font-bold tracking-[0.3em] text-[#D4AF37]">QUEEN BEAUTY HTX</h1>
          <div className="hidden md:flex items-center space-x-12">
            {['About', 'Services', 'Gallery', 'Contact'].map((item) => (
              <Link key={item} href={item === 'Services' ? '/services' : `#${item.toLowerCase()}`} className="text-[10px] tracking-[0.2em] font-bold uppercase transition-colors hover:text-[#D4AF37]">
                {item}
              </Link>
            ))}
            <button className="bg-[#1A1A1A] text-white px-8 py-2.5 rounded-full font-serif text-xs tracking-widest hover:bg-[#D4AF37] transition-all duration-500 shadow-lg hover:shadow-[#D4AF37]/20 uppercase">
              Book Now
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero.png"
            alt="Luxury Spa"
            fill
            className="object-cover scale-105"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{ y, opacity }}
          >
            <span className="inline-block px-4 py-1 border border-white/30 backdrop-blur-sm rounded-full text-[10px] tracking-[0.4em] uppercase mb-8">Houston's Premier Esthetician</span>
            <h1 className="font-serif text-7xl md:text-9xl font-bold mb-8 text-white drop-shadow-2xl">
              Unveil Your <span className="italic font-light">Glow</span>
            </h1>
            <p className="text-lg md:text-2xl font-light mb-12 max-w-2xl mx-auto text-white/90 tracking-wide leading-relaxed">
              Experience the royal treatment with bespoke clinical facials and luxury skin transformations tailored to your unique beauty.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/services">
                <button className="bg-white text-[#1A1A1A] px-10 py-5 rounded-none font-serif text-sm tracking-[0.2em] hover:bg-[#D4AF37] hover:text-white transition-all duration-500 shadow-2xl uppercase group">
                  Discover Menu <ArrowRight className="inline-block ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </button>
              </Link>
              <button className="text-white text-sm tracking-[0.2em] uppercase font-bold border-b border-white/30 pb-1 hover:border-white transition-all">
                The Experience
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-px h-16 bg-gradient-to-b from-white to-transparent" />
        </motion.div>
      </section>

      {/* About Section - Split Layout */}
      <section id="about" className="py-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/skincare_product.png"
                alt="Luxury Skincare"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-[#D4AF37] text-white p-12 rounded-2xl hidden md:block shadow-2xl">
              <Star className="w-8 h-8 mb-4 fill-white" />
              <p className="font-serif text-2xl">"Results you can see,<br />luxury you can feel."</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <Sparkles className="w-8 h-8 text-[#D4AF37] mb-8" />
            <h2 className="font-serif text-5xl md:text-6xl text-[#1A1A1A] mb-8 leading-tight">Beyond the<br /><span className="text-[#D4AF37] italic">Surface Level</span></h2>
            <p className="text-[#1A1A1A]/70 text-lg md:text-xl leading-relaxed mb-10 font-light">
              At Queen Beauty HTX, we believe every client deserves a million-dollar experience.
              Merging advanced clinical techniques with luxurious relaxation, we curate treatments that deliver undeniable results.
              Our approach is holistic, scientific, and centered entirely around you.
            </p>
            <div className="grid grid-cols-2 gap-8 mb-12">
              <div className="space-y-2">
                <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />
                <h4 className="font-bold text-xs tracking-widest uppercase">Expert Care</h4>
                <p className="text-sm text-gray-500">Certified clinical specialists</p>
              </div>
              <div className="space-y-2">
                <Zap className="w-6 h-6 text-[#D4AF37]" />
                <h4 className="font-bold text-xs tracking-widest uppercase">Premium Tech</h4>
                <p className="text-sm text-gray-500">State-of-the-art equipment</p>
              </div>
            </div>
            <Link href="/services" className="inline-flex items-center text-[#1A1A1A] font-bold text-xs tracking-[0.2em] uppercase border-b-2 border-[#D4AF37] pb-2 hover:text-[#D4AF37] transition-colors">
              Explore Our philosophy <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Philosophy / Values Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-serif text-4xl md:text-5xl mb-6">The Queen Standard</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Three pillars that define our commitment to your beauty journey.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: <ShieldCheck className="w-8 h-8" />, title: "Precision", desc: "Every treatment starts with a deep analytical look at your skin's unique DNA." },
              { icon: <Heart className="w-8 h-8" />, title: "Luxury", desc: "A sanctuary designed to provide peace for your mind and glow for your skin." },
              { icon: <Sparkles className="w-8 h-8" />, title: "Results", desc: "We don't just treat; we transform. Say goodbye to dull and hello to radiant." }
            ].map((pillar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="text-center group"
              >
                <div className="w-20 h-20 bg-[#D4AF37]/5 rounded-full flex items-center justify-center mx-auto mb-8 text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-white transition-all duration-500 shadow-sm group-hover:shadow-xl">
                  {pillar.icon}
                </div>
                <h3 className="font-serif text-2xl mb-4">{pillar.title}</h3>
                <p className="text-gray-500 leading-relaxed font-light">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview Grid */}
      <section className="py-32 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <h2 className="font-serif text-5xl mb-6">Exquisite Menu</h2>
              <p className="text-[#1A1A1A]/60 text-lg">From clinical peels to meditative facials, explore our curated selection of royal treatments.</p>
            </div>
            <Link href="/services">
              <button className="bg-[#1A1A1A] text-white px-8 py-4 rounded-none font-serif text-xs tracking-widest hover:bg-[#D4AF37] transition-all duration-300 uppercase">
                View Full Menu
              </button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Custom Facials", price: "From $150", desc: "Tailored to your skin's unique needs.", img: "/hero.png" },
              { title: "Advanced Peels", price: "From $200", desc: "Deep exfoliation for radiant renewal.", img: "/facial_setup.png" },
              { title: "Body Polish", price: "From $120", desc: "Full body glow and hydration.", img: "/spa_interior.png" }
            ].map((service, i) => (
              <Link href="/services" key={i}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-white group rounded-2xl overflow-hidden shadow-lg border border-gray-100 h-full flex flex-col"
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image src={service.img} alt={service.title} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                    <div className="absolute bottom-6 left-6 text-white">
                      <p className="text-[10px] tracking-[0.2em] uppercase font-bold text-[#D4AF37]">Premium Service</p>
                      <h3 className="font-serif text-2xl">{service.title}</h3>
                    </div>
                  </div>
                  <div className="p-8 flex-grow">
                    <p className="text-[#D4AF37] font-bold text-lg mb-4">{service.price}</p>
                    <p className="text-gray-500 mb-8 leading-relaxed font-light">{service.desc}</p>
                    <div className="flex items-center text-[#1A1A1A] group-hover:text-[#D4AF37] font-bold text-xs tracking-widest uppercase transition-colors">
                      Reserve Session <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-24">
            <div>
              <span className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] font-bold mb-4 block">Get in Touch</span>
              <h2 className="font-serif text-5xl md:text-6xl mb-8">Let's Start Your<br /><span className="italic font-light text-[#D4AF37]">Skin Journey</span></h2>
              <p className="text-gray-500 text-lg mb-12 max-w-md leading-relaxed">
                Ready to experience the royal treatment? Fill out the form below or reach out directly to schedule your transformation.
              </p>

              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[#D4AF37]/5 rounded-full flex items-center justify-center text-[#D4AF37] mr-6 shrink-0 border border-[#D4AF37]/10">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs tracking-widest uppercase mb-1">Our Sanctuary</h4>
                    <p className="text-gray-500">123 Luxury Lane, Houston, TX 77001</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[#D4AF37]/5 rounded-full flex items-center justify-center text-[#D4AF37] mr-6 shrink-0 border border-[#D4AF37]/10">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs tracking-widest uppercase mb-1">Speak with Us</h4>
                    <p className="text-gray-500">(713) 555-0123</p>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#FAFAFA] p-10 md:p-16 rounded-3xl shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-bl-full" />
              <form className="space-y-6 relative z-10">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] tracking-[0.2em] uppercase font-bold text-gray-400">Full Name</label>
                    <input type="text" className="w-full bg-white border border-gray-100 px-6 py-4 rounded-xl focus:outline-none focus:border-[#D4AF37] transition-colors font-light" placeholder="Jane Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] tracking-[0.2em] uppercase font-bold text-gray-400">Email Address</label>
                    <input type="email" className="w-full bg-white border border-gray-100 px-6 py-4 rounded-xl focus:outline-none focus:border-[#D4AF37] transition-colors font-light" placeholder="jane@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] tracking-[0.2em] uppercase font-bold text-gray-400">Service Interest</label>
                  <select className="w-full bg-white border border-gray-100 px-6 py-4 rounded-xl focus:outline-none focus:border-[#D4AF37] transition-colors font-light appearance-none">
                    <option>Custom Facial</option>
                    <option>Advanced Chemical Peel</option>
                    <option>Waxing Service</option>
                    <option>Eyebrow Lamination</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] tracking-[0.2em] uppercase font-bold text-gray-400">Your Message</label>
                  <textarea rows={4} className="w-full bg-white border border-gray-100 px-6 py-4 rounded-xl focus:outline-none focus:border-[#D4AF37] transition-colors font-light" placeholder="How can we help you glow?"></textarea>
                </div>
                <button className="w-full bg-[#1A1A1A] text-white py-5 rounded-xl font-serif text-sm tracking-[0.2em] uppercase hover:bg-[#D4AF37] transition-all duration-500 shadow-xl" type="button">
                  Send Inquiry
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-white py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-16">
          <div className="md:col-span-4">
            <h3 className="font-serif text-3xl text-[#D4AF37] mb-8 tracking-[0.3em]">QUEEN BEAUTY HTX</h3>
            <p className="text-gray-400 leading-relaxed mb-8">
              Houston's sanctuary for the modern woman. We combine clinical excellence with the art of relaxation.
            </p>
            <div className="flex space-x-6">
              <Instagram className="w-6 h-6 cursor-pointer hover:text-[#D4AF37] transition-colors" />
              <div className="w-6 h-6 border border-current rounded-full flex items-center justify-center text-[10px] font-bold cursor-pointer hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors uppercase">fb</div>
            </div>
          </div>
          <div className="md:col-span-2">
            <h4 className="font-serif text-xl mb-8 text-[#F3E5AB]">Navigation</h4>
            <ul className="space-y-4 text-sm text-gray-400 tracking-widest uppercase font-bold">
              <li><Link href="#about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Safety</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <h4 className="font-serif text-xl mb-8 text-[#F3E5AB]">Visit Us</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start tracking-wide"><MapPin className="w-5 h-5 mr-3 text-[#D4AF37] shrink-0" /> 123 Luxury Lane, Houston, TX 77001</li>
              <li className="flex items-center tracking-wide"><Phone className="w-5 h-5 mr-3 text-[#D4AF37] shrink-0" /> (713) 555-0123</li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <h4 className="font-serif text-xl mb-8 text-[#F3E5AB]">Opening Hours</h4>
            <ul className="space-y-4 text-sm text-gray-400 tracking-wide">
              <li className="flex justify-between"><span>Mon - Fri</span> <span>9:00 AM - 7:00 PM</span></li>
              <li className="flex justify-between"><span>Saturday</span> <span>10:00 AM - 5:00 PM</span></li>
              <li className="flex justify-between"><span>Sunday</span> <span>Closed</span></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 text-center text-gray-600 text-[10px] tracking-[0.4em] uppercase font-bold">
          © {new Date().getFullYear()} Queen Beauty HTX. All rights reserved. Designed for Royalty.
        </div>
      </footer>
    </div>
  );
}

