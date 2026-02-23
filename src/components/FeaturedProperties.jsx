import { motion } from 'framer-motion';
import { MapPin, ArrowUpRight, Wallet, CalendarDays, BadgeDollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';
import { properties } from '../data/properties';

const featuredList = properties.slice(0, 3);

export default function FeaturedProperties() {
    return (
        <section className="section-comfort bg-transparent pt-48 pb-32">
            <div className="container-comfort">
                <div className="flex flex-col items-center text-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <span className="text-accent-gold font-bold text-[10px] uppercase tracking-[0.5em] block">Exclusive Listings</span>
                        <h2 className="text-5xl md:text-7xl font-bold text-[#1e293b] tracking-tighter">عقارات النخبة المتاحة</h2>
                    </motion.div>
                    <div className="mt-8 h-1 w-20 bg-accent-gold/40 rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14">
                    {featuredList.map((prop, idx) => {
                        // تحديد نوع المعاملة لترتيب شكل البطاقة
                        const isRent = prop.transactionType === 'rent';
                        const isInstallments = prop.transactionType === 'installments';

                        // تحديد لون واسم التاج (Badge) اللي يظهر فوك الصورة
                        let badgeText = 'للبيع';
                        let badgeColor = 'bg-[#1e293b] text-accent-gold'; // ذهبي وكحلي للبيع

                        if (isRent) {
                            badgeText = 'للإيجار';
                            badgeColor = 'bg-emerald-500/90 text-white'; // أخضر للإيجار
                        } else if (isInstallments) {
                            badgeText = 'أقساط ميسرة';
                            badgeColor = 'bg-blue-600/90 text-white'; // أزرق للأقساط
                        }

                        return (
                            <Link to={`/property/${prop.id}`} key={prop.id}>
                                <motion.div
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1, duration: 1 }}
                                    className="group flex flex-col bg-white/50 backdrop-blur-xl border border-slate-200/60 rounded-[2rem] overflow-hidden transition-all duration-500 hover:bg-[#1e293b] hover:border-accent-gold/30 hover:shadow-[0_20px_40px_rgba(29,53,87,0.15)] hover:-translate-y-4 hover:scale-[1.02] h-full relative"
                                >
                                    <div className="relative aspect-[4/3] overflow-hidden">
                                        <img
                                            src={prop.image}
                                            alt={prop.title}
                                            className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-out"
                                        />
                                        <div className="absolute top-5 right-5 flex flex-col gap-2 items-end">
                                            {/* نوع العقار */}
                                            <div className="bg-white/80 group-hover:bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 text-[9px] font-black uppercase tracking-[0.3em] text-[#1e293b] group-hover:text-white rounded-full transition-colors duration-500">
                                                {prop.category}
                                            </div>
                                            {/* التاج الديناميكي (بيع، إيجار، أقساط) */}
                                            <motion.div
                                                initial={{ x: 20, opacity: 0 }}
                                                whileInView={{ x: 0, opacity: 1 }}
                                                className={`${badgeColor} px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] rounded-full shadow-lg backdrop-blur-md`}
                                            >
                                                {badgeText}
                                            </motion.div>
                                        </div>
                                    </div>

                                    <div className="p-8 space-y-8 flex-1 flex flex-col justify-between z-10">
                                        <div className="space-y-4 text-right">
                                            <h3 className="text-2xl font-bold text-[#1e293b] tracking-tight group-hover:text-white transition-colors duration-500">
                                                {prop.title}
                                            </h3>
                                            <div className="flex items-center justify-end gap-3 text-slate-500 group-hover:text-slate-300 transition-colors duration-500">
                                                <span className="text-base font-light">{prop.location}</span>
                                                <MapPin size={16} className="text-accent-gold" />
                                            </div>
                                        </div>

                                        {/* المنطقة الذكية اللي تتغير حسب المعاملة */}
                                        <div className="flex items-center justify-between pt-6 border-t border-slate-200/80 group-hover:border-white/10 transition-colors duration-500">

                                            {/* قسم الإيجار */}
                                            {isRent && (
                                                <div className="flex flex-col items-start leading-tight">
                                                    <span className="text-2xl font-bold text-[#1e293b] tracking-tighter group-hover:text-white transition-colors duration-500">
                                                        {prop.price} <span className="text-sm font-light text-slate-400">/ {prop.rentPeriod || 'شهرياً'}</span>
                                                    </span>
                                                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-500 flex items-center gap-1 mt-1">
                                                        <CalendarDays size={12} /> قيمة الإيجار
                                                    </span>
                                                </div>
                                            )}

                                            {/* قسم الأقساط */}
                                            {isInstallments && (
                                                <div className="flex flex-col items-start leading-tight">
                                                    <span className="text-xl font-bold text-[#1e293b] tracking-tighter group-hover:text-white transition-colors duration-500">
                                                        مقدم: {prop.downPayment}
                                                    </span>
                                                    <span className="text-[11px] font-bold text-blue-500 group-hover:text-blue-400 mt-1">
                                                        قسط: {prop.monthlyPayment}
                                                    </span>
                                                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 group-hover:text-slate-400/70 flex items-center gap-1 mt-1">
                                                        <Wallet size={12} /> خطة دفع مرنة
                                                    </span>
                                                </div>
                                            )}

                                            {/* قسم البيع المباشر (الافتراضي) */}
                                            {!isRent && !isInstallments && (
                                                <div className="flex flex-col items-start leading-tight">
                                                    <span className="text-3xl font-bold text-[#1e293b] tracking-tighter group-hover:text-white transition-colors duration-500">
                                                        {prop.price}
                                                    </span>
                                                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-accent-gold flex items-center gap-1 mt-1">
                                                        <BadgeDollarSign size={12} /> قيمة الاستثمار
                                                    </span>
                                                </div>
                                            )}

                                            {/* زر التفاصيل */}
                                            <div className="flex items-center gap-2 text-accent-gold font-bold text-[10px] uppercase tracking-[0.2em] group-hover:translate-x-[-5px] transition-transform duration-500 bg-accent-gold/10 p-2 rounded-full">
                                                <ArrowUpRight size={18} />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-accent-gold transition-all duration-500 group-hover:w-1/2 rounded-t-full opacity-0 group-hover:opacity-100" />
                                </motion.div>
                            </Link>
                        );
                    })}
                </div>

                <div className="mt-24 flex justify-center">
                    <Link to="/properties">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-12 py-5 bg-[#1e293b] border border-accent-gold/30 text-accent-gold font-bold uppercase tracking-[0.4em] text-[10px] hover:bg-accent-gold hover:text-[#1e293b] transition-all shadow-xl rounded-full"
                        >
                            Explore All Assets
                        </motion.button>
                    </Link>
                </div>
            </div>
        </section>
    );
}