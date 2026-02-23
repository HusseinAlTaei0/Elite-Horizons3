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

    // تحديد نوع المعاملة
    const isRent = property?.transactionType === 'rent';
    const isInstallments = property?.transactionType === 'installments';

    // Mortgage Calculator State (تأخذ القيمة الافتراضية من العقار إذا كان أقساط)
    const [downPayment, setDownPayment] = useState(isInstallments && property?.downPaymentNum ? (property.downPaymentNum / property.priceNum) * 100 : 25);
    const [years, setYears] = useState(20);
    const interestRate = 0.08;

    const monthlyPayment = useMemo(() => {
        if (!property || isRent) return 0; // لا توجد حاسبة للإيجار

        // إذا كان العقار أقساط وله قسط محدد في الداتا، نستخدمه، وإلا نحسبه.
        if (isInstallments && property.monthlyPaymentNum) {
            return property.monthlyPaymentNum;
        }

        const principal = property.priceNum * (1 - downPayment / 100);
        const monthlyRate = interestRate / 12;
        const numberOfPayments = years * 12;
        const payment = (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -numberOfPayments));
        return Math.round(payment);
    }, [property, downPayment, years, isRent, isInstallments]);

    if (!property) {
        return (
            <div className="min-h-screen bg-transparent flex items-center justify-center">
                <h1 className="text-4xl text-[#1e293b] font-bold">العقار غير موجود</h1>
            </div>
        );
    }

    // تحديد التاج والألوان
    let badgeText = 'للبيع';
    let badgeColor = 'bg-[#1e293b] text-accent-gold border-[#1e293b]';

    if (isRent) {
        badgeText = 'للإيجار';
        badgeColor = 'bg-emerald-50 text-emerald-600 border-emerald-200';
    } else if (isInstallments) {
        badgeText = 'أقساط ميسرة';
        badgeColor = 'bg-blue-50 text-blue-600 border-blue-200';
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

                <Link
                    to="/properties"
                    className="absolute top-10 right-10 z-20 flex items-center gap-2 bg-white/40 backdrop-blur-2xl border border-white/20 px-6 py-3 rounded-full text-[#1e293b] hover:bg-accent-gold hover:text-white transition-all group shadow-lg"
                >
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">العودة للقائمة</span>
                </Link>
            </div>

            <div className="container-comfort -mt-32 relative z-10 pb-32">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

                    {/* Main Info Column */}
                    <div className="lg:col-span-8 space-y-16">
                        <div className="bg-white/60 backdrop-blur-2xl border border-white/40 p-12 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-12">
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="text-accent-gold font-bold text-[10px] uppercase tracking-[0.8em] block">
                                            {property.category}
                                        </span>
                                        {/* التاج الذكي */}
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-widest border ${badgeColor}`}>
                                            {badgeText}
                                        </span>
                                    </div>
                                    <h1 className="text-5xl md:text-7xl font-bold text-[#1e293b] tracking-tighter">
                                        {property.title}
                                    </h1>
                                    <div className="flex items-center gap-3 text-slate-500">
                                        <MapPin size={18} className="text-accent-gold" />
                                        <span className="text-xl font-light">{property.location}</span>
                                    </div>
                                </div>
                                <div className="text-left md:text-right flex flex-col items-start md:items-end">
                                    {/* السعر الذكي */}
                                    <span className="text-5xl md:text-6xl font-black text-accent-gold tracking-tighter block leading-none">
                                        {property.price}
                                        {isRent && <span className="text-2xl text-slate-400 font-light ml-2">/ {property.rentPeriod || 'شهر'}</span>}
                                    </span>
                                    <span className="text-xs text-slate-400 uppercase tracking-[0.3em] font-bold mt-4 block">
                                        {isRent ? 'قيمة الإيجار' : 'Investment Value'}
                                    </span>
                                </div>
                            </div>

                            {/* Specification Grid */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-y border-slate-200/50">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-white border border-slate-100 shadow-sm rounded-2xl text-accent-gold">
                                        <Ruler size={24} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[9px] text-slate-400 uppercase font-black">المساحة</span>
                                        <span className="text-lg font-bold text-[#1e293b]">{property.area}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-white border border-slate-100 shadow-sm rounded-2xl text-accent-gold">
                                        <Bed size={24} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[9px] text-slate-400 uppercase font-black">الغرف</span>
                                        <span className="text-lg font-bold text-[#1e293b]">{property.bedrooms} غرفة</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-white border border-slate-100 shadow-sm rounded-2xl text-accent-gold">
                                        <Bath size={24} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[9px] text-slate-400 uppercase font-black">الحمامات</span>
                                        <span className="text-lg font-bold text-[#1e293b]">{property.bathrooms} حمام</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-white border border-slate-100 shadow-sm rounded-2xl text-accent-gold">
                                        <Shield size={24} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[9px] text-slate-400 uppercase font-black">الحالة</span>
                                        <span className="text-lg font-bold text-emerald-600">{property.status || 'ممتاز'}</span>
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

                        {/* Investment Intelligence - يظهر فقط في حالة البيع أو الأقساط */}
                        {!isRent && (
                            <div className="bg-white/60 backdrop-blur-2xl border border-white/40 p-12 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-12">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <h2 className="text-3xl font-bold text-[#1e293b] tracking-tight flex items-center gap-4">
                                        {isInstallments ? 'خطة الدفع والأقساط' : 'ذكاء الاستثمار'}
                                        <Calculator className="text-accent-gold" size={28} />
                                    </h2>
                                    {!isInstallments && (
                                        <div className="px-4 py-1.5 bg-accent-gold/10 border border-accent-gold/20 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-accent-gold">
                                            Estimated ROI: 8.4%
                                        </div>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                                    <div className="space-y-10">
                                        <div className="space-y-6">
                                            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em]">
                                                <span className="text-[#1e293b]">الدفعة الأولى (المقدم)</span>
                                                <span className="text-accent-gold">{Math.round(downPayment)}%</span>
                                            </div>
                                            <input
                                                type="range"
                                                min="10"
                                                max="90"
                                                step="5"
                                                value={downPayment}
                                                onChange={(e) => setDownPayment(parseInt(e.target.value))}
                                                className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-accent-gold"
                                                disabled={isInstallments && property.downPaymentNum} // تعتيل إذا كان القسط ثابت من الداتا
                                            />
                                        </div>
                                        <div className="space-y-6">
                                            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em]">
                                                <span className="text-[#1e293b]">مدة القسط</span>
                                                <span className="text-accent-gold">{years} سنة</span>
                                            </div>
                                            <input
                                                type="range"
                                                min="1"
                                                max="30"
                                                step="1"
                                                value={years}
                                                onChange={(e) => setYears(parseInt(e.target.value))}
                                                className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-accent-gold"
                                                disabled={isInstallments && property.monthlyPaymentNum}
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-col items-center justify-center p-8 bg-white border border-slate-200 shadow-sm rounded-3xl space-y-4">
                                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">القسط الشهري المقدر</span>
                                        <span className="text-4xl md:text-5xl font-black text-[#1e293b] tracking-tighter">
                                            {isInstallments && property.monthlyPayment ? property.monthlyPayment : `$${monthlyPayment.toLocaleString()}`}
                                        </span>
                                        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 italic text-center px-4">
                                            <Info size={12} className="text-accent-gold min-w-3" />
                                            <span>{isInstallments ? 'هذه الأرقام تقريبية وتعتمد على الاتفاق النهائي' : 'بناءً على نسبة فائدة 8% سنوياً'}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Amenities Section */}
                        <div className="space-y-10">
                            <h2 className="text-3xl font-bold text-[#1e293b] tracking-tight flex items-center gap-4">
                                المزايا والخدمات
                                <div className="h-px flex-1 bg-slate-200" />
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {property.amenities.map((amenity, idx) => {
                                    const Icon = iconMap[amenity] || Zap;
                                    return (
                                        <motion.div
                                            key={idx}
                                            whileHover={{ y: -5 }}
                                            className="p-6 bg-white/60 border border-white/40 rounded-3xl flex items-center gap-4 shadow-sm backdrop-blur-xl"
                                        >
                                            <div className="p-3 bg-white shadow-sm border border-slate-100 rounded-2xl text-accent-gold">
                                                <Icon size={20} />
                                            </div>
                                            <span className="text-lg font-medium text-[#1e293b]">{amenity}</span>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar - Sticky CTA */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-32 space-y-8">
                            <div className="bg-white/60 border border-white/40 p-10 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-2xl overflow-hidden relative">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-accent-gold/10 blur-3xl rounded-full -mr-16 -mt-16 pointer-events-none" />
                                <div className="relative z-10 space-y-8">
                                    <div className="space-y-2">
                                        <h3 className="text-2xl font-bold text-[#1e293b]">تواصل مع المستشار</h3>
                                        <p className="text-sm text-slate-500 font-medium leading-relaxed">سوف يتواصل معك أحد خبراء النخبة خلال 24 ساعة لترتيب زيارة أو تقديم تفاصيل إضافية.</p>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="p-4 bg-white border border-slate-100 shadow-sm rounded-2xl flex justify-between items-center">
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">رقم المرجع</span>
                                            <span className="text-lg font-bold text-[#1e293b] font-mono tracking-widest">REF-{property.id}</span>
                                        </div>
                                    </div>

                                    <motion.button
                                        onClick={() => setShowModal(true)}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full bg-[#1e293b] text-white py-6 rounded-2xl font-black text-xs uppercase tracking-[0.4em] shadow-xl hover:bg-accent-gold transition-colors duration-500 flex items-center justify-center gap-4 relative overflow-hidden group"
                                    >
                                        <span className="relative z-10">تواصل الآن</span>
                                    </motion.button>

                                    <div className="flex items-center justify-center gap-2 text-emerald-600 font-bold text-[9px] uppercase tracking-[0.3em]">
                                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                                        المستشار متاح حالياً
                                    </div>
                                </div>
                            </div>

                            {/* Mini Map Placeholder */}
                            <div className="bg-white/60 border border-white/40 backdrop-blur-xl rounded-[2.5rem] h-64 flex items-center justify-center text-center p-10 shadow-sm group cursor-pointer overflow-hidden relative">
                                <div className="absolute inset-0 bg-slate-100 opacity-50 grayscale group-hover:grayscale-0 transition-all duration-1000 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
                                <div className="relative z-10 space-y-4">
                                    <MapPin size={40} className="mx-auto text-[#1e293b] group-hover:text-accent-gold transition-colors duration-500" />
                                    <p className="text-[10px] font-bold text-[#1e293b] uppercase tracking-[0.4em]">الموقع الجغرافي مدقق</p>
                                    <span className="text-[11px] text-slate-500 font-light block">{property.location}</span>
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
                            className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-xl bg-white/80 backdrop-blur-2xl border border-white/40 rounded-[3rem] p-12 md:p-16 shadow-2xl"
                        >
                            <button
                                onClick={() => setShowModal(false)}
                                className="absolute top-8 left-8 text-slate-400 hover:text-[#1e293b] transition-colors"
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
                                        <div className="space-y-4 text-right">
                                            <span className="text-accent-gold font-bold text-[10px] uppercase tracking-[0.4em] block">Inquiry Dashboard</span>
                                            <h2 className="text-3xl md:text-4xl font-bold text-[#1e293b] tracking-tight">تأكيد الاهتمام بالعقار</h2>
                                            <p className="text-slate-500 text-sm font-medium">{property.title} — {property.location}</p>
                                        </div>

                                        <form onSubmit={handleFormSubmit} className="space-y-10 text-right">
                                            <div className="space-y-8">
                                                <div className="relative group">
                                                    <input required type="text" placeholder=" " className="peer w-full bg-transparent border-b-2 border-slate-200 py-3 text-lg font-bold text-[#1e293b] outline-none focus:border-accent-gold transition-all" />
                                                    <label className="absolute right-0 top-3 text-slate-400 text-xs font-black uppercase tracking-[0.2em] pointer-events-none transition-all peer-focus:-top-6 peer-focus:text-accent-gold peer-valid:-top-6 peer-valid:text-slate-400">الاسم الكامل</label>
                                                </div>
                                                <div className="relative group">
                                                    <input required type="tel" placeholder=" " className="peer w-full bg-transparent border-b-2 border-slate-200 py-3 text-lg font-bold text-[#1e293b] outline-none focus:border-accent-gold transition-all" />
                                                    <label className="absolute right-0 top-3 text-slate-400 text-xs font-black uppercase tracking-[0.2em] pointer-events-none transition-all peer-focus:-top-6 peer-focus:text-accent-gold peer-valid:-top-6 peer-valid:text-slate-400">رقم الهاتف</label>
                                                </div>
                                            </div>

                                            <motion.button
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                                className="w-full bg-[#1e293b] text-accent-gold py-6 rounded-full font-black uppercase tracking-[0.4em] text-[11px] shadow-xl hover:bg-accent-gold hover:text-[#1e293b] flex items-center justify-center gap-4 transition-all duration-500"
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
                                        <div className="p-10 bg-accent-gold/10 rounded-full text-accent-gold border border-accent-gold/20 shadow-inner">
                                            <CheckCircle2 size={80} />
                                        </div>
                                        <div className="space-y-4">
                                            <h2 className="text-4xl font-bold text-[#1e293b] tracking-tight">تم الاستلام</h2>
                                            <p className="text-slate-500 max-w-xs mx-auto font-medium leading-relaxed">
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