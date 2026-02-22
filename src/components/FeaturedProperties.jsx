import { motion } from 'framer-motion';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { properties } from '../data/properties';

// Showcase only the first 3 elite properties on the home page
const featuredList = properties.slice(0, 3);

export default function FeaturedProperties() {
    return (
        <section className="section-comfort bg-dark pt-48 pb-32">
            <div className="container-comfort">
                {/* Section Header - Zero Overlap Rhythms */}
                <div className="flex flex-col items-center text-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <span className="text-accent-gold font-bold text-[10px] uppercase tracking-[0.5em] block">Exclusive Listings</span>
                        <h2 className="text-5xl md:text-7xl font-bold text-light tracking-tighter">عقارات النخبة المتاحة</h2>
                    </motion.div>
                    <div className="mt-8 h-1 w-20 bg-accent-gold/20 rounded-full" />
                </div>

                {/* Breathable 3-Column Grid - Calm Luxury gap-14 */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14">
                    {featuredList.map((prop, idx) => (
                        <Link to={`/property/${prop.id}`} key={prop.id}>
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1, duration: 1 }}
                                className="group flex flex-col bg-navy-light/20 border border-white/5 rounded-2xl overflow-hidden hover:border-accent-gold/20 transition-all duration-700 h-full"
                            >
                                <div className="relative aspect-[4/3] overflow-hidden">
                                    <motion.img
                                        whileHover={{ scale: 1.1 }}
                                        transition={{ duration: 1.5 }}
                                        src={prop.image}
                                        alt={prop.title}
                                        className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-1000"
                                    />
                                    <div className="absolute top-5 right-5 flex flex-col gap-2 items-end">
                                        <div className="bg-dark/80 backdrop-blur-md border border-white/10 px-4 py-1.5 text-[9px] font-black uppercase tracking-[0.3em] text-accent-gold rounded-full">
                                            {prop.category}
                                        </div>
                                        {prop.status && (
                                            <motion.div
                                                initial={{ x: 20, opacity: 0 }}
                                                whileInView={{ x: 0, opacity: 1 }}
                                                className="bg-accent-gold text-dark px-3 py-1 text-[8px] font-black uppercase tracking-[0.2em] rounded-full shadow-2xl"
                                            >
                                                {prop.status}
                                            </motion.div>
                                        )}
                                    </div>
                                </div>

                                <div className="p-8 space-y-8 flex-1 flex flex-col justify-between">
                                    <div className="space-y-4 text-right">
                                        <h3 className="text-2xl font-bold text-light tracking-tight group-hover:text-accent-gold transition-colors duration-500">
                                            {prop.title}
                                        </h3>
                                        <div className="flex items-center justify-end gap-3 text-light-muted">
                                            <span className="text-base font-light">{prop.location}</span>
                                            <MapPin size={16} className="text-accent-gold" />
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between pt-6 border-t border-white/5">
                                        <div className="flex flex-col items-start leading-tight">
                                            <span className="text-3xl font-bold text-light tracking-tighter">{prop.price}</span>
                                            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-light/20">Investment Value</span>
                                        </div>
                                        <motion.div
                                            whileHover={{ x: -5 }}
                                            className="flex items-center gap-3 text-accent-gold font-bold text-[10px] uppercase tracking-[0.3em]"
                                        >
                                            <span>عرض التفاصيل</span>
                                            <ArrowUpRight size={18} />
                                        </motion.div>
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>

                <div className="mt-24 flex justify-center">
                    <Link to="/properties">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-12 py-5 bg-navy border border-accent-gold/30 text-accent-gold font-bold uppercase tracking-[0.4em] text-[10px] hover:bg-accent-gold/10 transition-all shadow-luxury"
                        >
                            Explore All Assets
                        </motion.button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
