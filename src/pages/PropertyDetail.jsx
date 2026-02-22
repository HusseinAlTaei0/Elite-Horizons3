import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ArrowLeft, Ruler, Bed, Bath, Shield, Zap, Waves, Car, Camera, Warehouse, Send, CheckCircle2, Calculator, Info, X } from 'lucide-react';
import { properties } from '../data/properties';

export default function PropertyDetail() {
    const { id } = useParams();
    const property = properties.find(p => p.id === parseInt(id));
    const [showModal, setShowModal] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    // Mortgage Calculator State
    const [downPayment, setDownPayment] = useState(25); // 25%
    const [years, setYears] = useState(20);
    const interestRate = 0.08; // Estimated Iraqi real estate loan rate

    const monthlyPayment = useMemo(() => {
        if (!property) return 0;
        const principal = property.priceNum * (1 - downPayment / 100);
        const monthlyRate = interestRate / 12;
        const numberOfPayments = years * 12;
        const payment = (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -numberOfPayments));
        return Math.round(payment);
    }, [property, downPayment, years]);

    if (!property) {
        return (
            <div className="min-h-screen bg-transparent flex items-center justify-center">
                <h1 className="text-4xl text-[#1e293b] font-bold">العقار غير موجود</h1>
            </div>
        );
    }

    const iconMap = {
        'مسبح خارجي': Waves,
        'مسبح داخلي': Waves,
        'منظومة ذكية': Zap,
        'نظام سمارت هوم': Zap,
        'كراج خاص': Car,
        'كراج خاص لـ 4 سيارات': Car,
        'كاميرات مراقبة': Camera,
        'نظام حماية': Shield,
        'أمن 24 ساعة': Shield,
        'مصعد زجاجي': Warehouse,
        'خزائن ملابس مدمجة': Warehouse,
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => {
            setShowModal(false);
            setSubmitted(false);
        }, 3000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="bg-transparent min-h-screen text-right"
            dir="rtl"
        >
            {/* Hero Gallery Section */}
            <div className="relative h-[70vh] w-full overflow-hidden">
                <motion.img
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 2 }}
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover grayscale-[10%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#FDFCF8] via-white/10 to-transparent" />

                {/* Floating Back Button */}
                <Link
                    to="/properties"
                    className="absolute top-10 right-10 z-20 flex items-center gap-2 bg-white/40 backdrop-blur-2xl border border-white/20 px-6 py-3 rounded-full text-[#1e293b] hover:bg-accent-gold hover:text-white transition-all group"
                >
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">العودة للقائمة</span>
                </Link>
            </div>

            <div className="container-comfort -mt-32 relative z-10 pb-32">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

                    {/* Main Info Column */}
                    <div className="lg:col-span-8 space-y-16">
                        <div className="bg-white/40 backdrop-blur-2xl border border-white/20 p-12 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
                                <div className="space-y-4">
                                    <span className="text-accent-gold font-bold text-[10px] uppercase tracking-[0.8em] block mb-2">
                                        {property.category}
                                    </span>
                                    <h1 className="text-5xl md:text-7xl font-bold text-[#1e293b] tracking-tighter">
                                        {property.title}
                                    </h1>
                                    <div className="flex items-center gap-3 text-slate-500">
                                        <MapPin size={18} className="text-accent-gold" />
                                        <span className="text-xl font-light">{property.location}</span>
                                    </div>
                                </div>
                                <div className="text-left md:text-right">
                                    <span className="text-5xl md:text-6xl font-black text-accent-gold tracking-tighter block">
                                        {property.price}
                                    </span>
                                    <span className="text-xs text-slate-400 uppercase tracking-[0.3em] font-bold mt-2 block">Premium Listing</span>
                                </div>
                            </div>

                            {/* Specification Grid */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-y border-slate-100">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-slate-50 rounded-2xl text-accent-gold">
                                        <Ruler size={24} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[9px] text-slate-400 uppercase font-black">المساحة</span>
                                        <span className="text-lg font-bold text-[#1e293b]">{property.area}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-slate-50 rounded-2xl text-accent-gold">
                                        <Bed size={24} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[9px] text-slate-400 uppercase font-black">الغرف</span>
                                        <span className="text-lg font-bold text-[#1e293b]">{property.bedrooms} غرفة</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-slate-50 rounded-2xl text-accent-gold">
                                        <Bath size={24} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[9px] text-slate-400 uppercase font-black">الحمامات</span>
                                        <span className="text-lg font-bold text-[#1e293b]">{property.bathrooms} حمام</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-slate-50 rounded-2xl text-accent-gold">
                                        <Shield size={24} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[9px] text-slate-400 uppercase font-black">الحالة</span>
                                        <span className="text-lg font-bold text-[#0f172a] text-green-600">ممتاز</span>
                                    </div>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="pt-12 space-y-6">
                                <h2 className="text-2xl font-bold text-[#1e293b] tracking-tight">التفاصيل المعمارية</h2>
                                <p className="text-xl text-slate-600 leading-relaxed font-light">
                                    {property.description}
                                </p>
                            </div>
                        </div>

                        {/* Investment Intelligence - New Section */}
                        <div className="bg-white/40 backdrop-blur-2xl border border-white/20 p-12 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-12">
                            <div className="flex items-center justify-between">
                                <h2 className="text-3xl font-bold text-[#1e293b] tracking-tight flex items-center gap-4">
                                    ذكاء الاستثمار
                                    <Calculator className="text-accent-gold" size={28} />
                                </h2>
                                <div className="px-4 py-1.5 bg-accent-gold/10 border border-accent-gold/20 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-accent-gold">
                                    Estimated ROI: 8.4%
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                                <div className="space-y-10">
                                    <div className="space-y-6">
                                        <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em]">
                                            <span className="text-[#1e293b]">دفعة أولى</span>
                                            <span className="text-accent-gold">{downPayment}%</span>
                                        </div>
                                        <input
                                            type="range"
                                            min="10"
                                            max="90"
                                            step="5"
                                            value={downPayment}
                                            onChange={(e) => setDownPayment(parseInt(e.target.value))}
                                            className="w-full h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-accent-gold"
                                        />
                                    </div>
                                    <div className="space-y-6">
                                        <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em]">
                                            <span className="text-[#1e293b]">مدة القسط</span>
                                            <span className="text-accent-gold">{years} سنة</span>
                                        </div>
                                        <input
                                            type="range"
                                            min="5"
                                            max="30"
                                            step="1"
                                            value={years}
                                            onChange={(e) => setYears(parseInt(e.target.value))}
                                            className="w-full h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-accent-gold"
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col items-center justify-center p-8 bg-slate-50 rounded-3xl border border-slate-100 space-y-4">
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">القسط الشهري المقدر</span>
                                    <span className="text-5xl font-black text-[#1e293b] tracking-tighter">${monthlyPayment.toLocaleString()}</span>
                                    <div className="flex items-center gap-2 text-[10px] font-bold text-accent-gold/60 italic">
                                        <Info size={12} />
                                        <span>بناءً على نسبة فائدة 8% سنوياً</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Amenities Section */}
                        <div className="space-y-10">
                            <h2 className="text-3xl font-bold text-[#1e293b] tracking-tight flex items-center gap-4">
                                المزايا والخدمات
                                <div className="h-px flex-1 bg-slate-100" />
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {property.amenities.map((amenity, idx) => {
                                    const Icon = iconMap[amenity] || Zap;
                                    return (
                                        <motion.div
                                            key={idx}
                                            whileHover={{ y: -5 }}
                                            className="p-8 bg-white/40 border border-white/10 rounded-3xl flex items-center gap-6 shadow-sm backdrop-blur-xl"
                                        >
                                            <div className="p-3 bg-accent-gold/5 rounded-2xl text-accent-gold">
                                                <Icon size={24} />
                                            </div>
                                            <span className="text-lg font-medium text-slate-600">{amenity}</span>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar - Sticky CTA */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-32 space-y-8">
                            <div className="bg-white/40 border border-white/20 p-10 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-2xl overflow-hidden relative">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-accent-gold/5 blur-3xl rounded-full -mr-16 -mt-16" />
                                <div className="relative z-10 space-y-8">
                                    <div className="space-y-2">
                                        <h3 className="text-2xl font-bold text-[#1e293b]">تواصل مع المستشار</h3>
                                        <p className="text-sm text-slate-500 font-medium">سوف يتواصل معك أحد خبراء النخبة خلال 24 ساعة.</p>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1 block text-right">المساحة الإجمالية</span>
                                            <span className="text-xl font-bold text-[#1e293b] block text-right">{property.area}</span>
                                        </div>
                                    </div>

                                    <motion.button
                                        onClick={() => setShowModal(true)}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full bg-[#1d3557] text-white py-6 rounded-2xl font-black text-xs uppercase tracking-[0.4em] shadow-xl shadow-slate-200/50 border border-white/10 flex items-center justify-center gap-4 relative overflow-hidden group"
                                    >
                                        <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                                        <span className="relative z-10">تواصل الآن</span>
                                    </motion.button>

                                    <div className="flex items-center justify-center gap-2 text-accent-gold font-bold text-[9px] uppercase tracking-[0.3em]">
                                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                                        المستشار متاح حالياً
                                    </div>
                                </div>
                            </div>

                            {/* Mini Map Placeholder */}
                            <div className="bg-slate-50 border border-slate-100 rounded-[2.5rem] h-64 flex items-center justify-center text-center p-10 grayscale hover:grayscale-0 transition-all duration-1000">
                                <div className="space-y-4">
                                    <MapPin size={40} className="mx-auto text-accent-gold/30" />
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.4em]">الموقع الجغرافي مدقق</p>
                                    <span className="text-[11px] text-accent-gold font-light">{property.location}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* Inquiry Modal */}
            <AnimatePresence>
                {showModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowModal(false)}
                            className="absolute inset-0 bg-[#FDFCF8]/80 backdrop-blur-2xl"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-xl bg-white/40 backdrop-blur-2xl border border-white/20 rounded-[3rem] p-12 md:p-16 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
                        >
                            <button
                                onClick={() => setShowModal(false)}
                                className="absolute top-8 left-8 text-slate-300 hover:text-[#1e293b] transition-colors"
                            >
                                <X size={24} />
                            </button>

                            <AnimatePresence mode="wait">
                                {!submitted ? (
                                    <motion.div
                                        key="form"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-12"
                                    >
                                        <div className="space-y-4">
                                            <span className="text-accent-gold font-bold text-[10px] uppercase tracking-[0.4em] block">Inquiry Dashboard</span>
                                            <h2 className="text-4xl font-bold text-[#1e293b] tracking-tight">تأكيد الاهتمام بالعقار</h2>
                                            <p className="text-slate-400 text-sm">{property.title} — {property.location}</p>
                                        </div>

                                        <form onSubmit={handleFormSubmit} className="space-y-10">
                                            <div className="space-y-8">
                                                <div className="relative group">
                                                    <input required type="text" placeholder=" " className="peer w-full bg-transparent border-b-2 border-slate-100 py-3 text-lg font-medium text-[#1e293b] outline-none focus:border-accent-gold transition-all" />
                                                    <label className="absolute right-0 top-3 text-slate-300 text-xs font-black uppercase tracking-[0.3em] pointer-events-none transition-all peer-focus:-top-6 peer-focus:text-accent-gold">الاسم الكامل</label>
                                                </div>
                                                <div className="relative group">
                                                    <input required type="tel" placeholder=" " className="peer w-full bg-transparent border-b-2 border-slate-100 py-3 text-lg font-medium text-[#1e293b] outline-none focus:border-accent-gold transition-all" />
                                                    <label className="absolute right-0 top-3 text-slate-300 text-xs font-black uppercase tracking-[0.3em] pointer-events-none transition-all peer-focus:-top-6 peer-focus:text-accent-gold">رقم الهاتف</label>
                                                </div>
                                            </div>

                                            <motion.button
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                                className="w-full bg-accent-gold text-white py-6 rounded-full font-black uppercase tracking-[0.6em] text-[10px] shadow-xl flex items-center justify-center gap-4 transition-all duration-700"
                                            >
                                                <span>إرسال الطلب</span>
                                                <Send size={18} />
                                            </motion.button>
                                        </form>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="flex flex-col items-center justify-center py-10 text-center space-y-8"
                                    >
                                        <div className="p-10 bg-accent-gold/10 rounded-full text-accent-gold border border-accent-gold/20 shadow-[0_0_50px_rgba(197,163,93,0.1)]">
                                            <CheckCircle2 size={80} />
                                        </div>
                                        <div className="space-y-4">
                                            <h2 className="text-4xl font-bold text-[#0f172a] tracking-tight">تم الاستلام</h2>
                                            <p className="text-slate-500 max-w-xs mx-auto font-light leading-relaxed">
                                                لقد تم تخصيص مستشار عقاري لطلبك. سنتواصل معك في أقرب وقت.
                                            </p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
