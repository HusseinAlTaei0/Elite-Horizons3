import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { MapPin, ArrowUpRight, Search, Ban, Wallet, CalendarDays, BadgeDollarSign } from 'lucide-react';
import { properties } from '../data/properties';
import CustomDropdown from '../components/CustomDropdown';

const propertyTypes = [
    { label: 'كل الفئات', value: 'all' },
    { label: 'فلل', value: 'villas' },
    { label: 'شقق', value: 'apartments' },
    { label: 'قصور', value: 'mansions' },
    { label: 'أراضي', value: 'lands' },
];

const cityOptions = [
    { label: 'كل المدن', value: 'all-iraq' },
    { label: 'بغداد', value: 'baghdad' },
    { label: 'أربيل', value: 'erbil' },
    { label: 'البصرة', value: 'basra' },
    { label: 'السليمانية', value: 'sulaymaniyah' },
];

// التعديل 1: حذفنا الشراء وضفنا الأقساط
const transactionTypes = [
    { label: 'كل العمليات', value: 'all' },
    { label: 'بيع', value: 'sale' },
    { label: 'تأجير', value: 'rent' },
    { label: 'أقساط', value: 'installments' },
];

const priceRanges = [
    { label: 'كل الأسعار', value: 'all' },
    { label: 'أقل من $100,000', value: '0-100000' },
    { label: '$100,000 - $300,000', value: '100000-300000' },
    { label: '$300,000 - $700,000', value: '300000-700000' },
    { label: '$700,000 - $1,500,000', value: '700000-1500000' },
    { label: 'أكثر من $1,500,000', value: '1500000-plus' },
];

export default function Properties() {
    const [searchParams, setSearchParams] = useSearchParams();

    // State driven by search params
    const [search, setSearch] = useState(searchParams.get('search') || '');
    const [city, setCity] = useState(searchParams.get('city') || 'all-iraq');
    const [type, setType] = useState(searchParams.get('type') || 'all');
    const [transaction, setTransaction] = useState(searchParams.get('transaction') || 'all');
    const [price, setPrice] = useState(searchParams.get('price') || 'all');

    // Update state if query params change
    useEffect(() => {
        setSearch(searchParams.get('search') || '');
        setCity(searchParams.get('city') || 'all-iraq');
        setType(searchParams.get('type') || 'all');
        setTransaction(searchParams.get('transaction') || 'all');
        setPrice(searchParams.get('price') || 'all');
    }, [searchParams]);

    // Filtering Logic
    const filteredProperties = useMemo(() => {
        return properties.filter(prop => {
            const matchesSearch = search === '' ||
                prop.title.toLowerCase().includes(search.toLowerCase()) ||
                prop.location.toLowerCase().includes(search.toLowerCase());

            const matchesCity = city === 'all-iraq' || prop.city === city;
            const matchesType = type === 'all' || prop.type === type;
            const matchesTransaction = transaction === 'all' || prop.transactionType === transaction;

            // Price filtering logic
            let matchesPrice = true;
            if (price !== 'all') {
                const priceNum = prop.priceNum;
                if (price === '0-100000') matchesPrice = priceNum < 100000;
                else if (price === '100000-300000') matchesPrice = priceNum >= 100000 && priceNum <= 300000;
                else if (price === '300000-700000') matchesPrice = priceNum >= 300000 && priceNum <= 700000;
                else if (price === '700000-1500000') matchesPrice = priceNum >= 700000 && priceNum <= 1500000;
                else if (price === '1500000-plus') matchesPrice = priceNum > 1500000;
            }

            return matchesSearch && matchesCity && matchesType && matchesTransaction && matchesPrice;
        });
    }, [search, city, type, transaction, price]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="bg-transparent pt-40 min-h-screen"
        >
            <div className="container-comfort pb-32 font-['Cairo']">
                {/* Header Section */}
                <div className="flex flex-col items-center text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="space-y-6"
                    >
                        <span className="text-accent-gold font-bold text-[10px] uppercase tracking-[0.6em] block">Exclusive Portfolio</span>
                        <h1 className="text-6xl md:text-8xl font-bold text-[#1e293b] tracking-tighter leading-tight">
                            محفظة <span className="text-accent-gold italic font-light">النخبة</span>
                        </h1>
                    </motion.div>

                    {/* Advanced Filter Bar */}
                    <div className="mt-16 w-full max-w-7xl mx-auto space-y-8 relative z-[60] overflow-visible">
                        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-4 items-end p-4 bg-white/40 border border-slate-200/60 rounded-3xl backdrop-blur-2xl overflow-visible shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                            <div className="space-y-2">
                                <CustomDropdown options={cityOptions} value={city} onChange={(opt) => setCity(opt.value)} placeholder="الموقع" />
                            </div>
                            <div className="space-y-2">
                                <CustomDropdown options={propertyTypes} value={type} onChange={(opt) => setType(opt.value)} placeholder="نوع العقار" />
                            </div>
                            <div className="space-y-2">
                                <CustomDropdown options={transactionTypes} value={transaction} onChange={(opt) => setTransaction(opt.value)} placeholder="نوع المعاملة" />
                            </div>
                            <div className="space-y-2">
                                <CustomDropdown options={priceRanges} value={price} onChange={(opt) => setPrice(opt.value)} placeholder="نطاق السعر" />
                            </div>
                            <div className="space-y-2 relative group">
                                <div className="absolute right-4 top-[3.25rem] -translate-y-1/2 ">
                                    <Search size={14} className="text-slate-400 group-hover:text-accent-gold transition-colors" />
                                </div>
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="كلمة البحث..."
                                    className="w-full bg-slate-50 border border-slate-200 py-3.5 pr-10 pl-4 rounded-xl text-sm font-bold text-[#1e293b] placeholder:text-slate-400 outline-none focus:border-accent-gold/50 transition-all text-right"
                                />
                            </div>
                        </div>

                        {/* Result Meta */}
                        <div className="flex items-center justify-between px-6">
                            <div className="flex items-center gap-3">
                                <div className="h-px w-8 bg-accent-gold/50" />
                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                                    {filteredProperties.length} عقار مطابق لتطلعاتك
                                </span>
                            </div>
                            {(search || city !== 'all-iraq' || type !== 'all' || transaction !== 'all' || price !== 'all') && (
                                <button
                                    onClick={() => {
                                        setSearch(''); setCity('all-iraq'); setType('all'); setTransaction('all'); setPrice('all');
                                    }}
                                    className="text-[9px] font-black text-accent-gold uppercase tracking-widest hover:text-[#0f172a] transition-colors flex items-center gap-2"
                                >
                                    إعادة ضبط المرشحات <Ban size={10} />
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Property Grid */}
                <div className="relative min-h-[400px]">
                    <AnimatePresence mode="popLayout">
                        {filteredProperties.length > 0 ? (
                            <motion.div
                                layout
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14"
                            >
                                {filteredProperties.map((prop, idx) => {
                                    // التعديل 2: المنطق الشرطي للبطاقات الذكية
                                    const isRent = prop.transactionType === 'rent';
                                    const isInstallments = prop.transactionType === 'installments';

                                    let badgeText = 'للبيع';
                                    let badgeColor = 'bg-[#1e293b] text-accent-gold';

                                    if (isRent) {
                                        badgeText = 'للإيجار';
                                        badgeColor = 'bg-emerald-500/90 text-white';
                                    } else if (isInstallments) {
                                        badgeText = 'أقساط ميسرة';
                                        badgeColor = 'bg-blue-600/90 text-white';
                                    }

                                    return (
                                        <motion.div
                                            layout
                                            key={prop.id}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            transition={{ duration: 0.5 }}
                                        >
                                            <Link to={`/property/${prop.id}`}>
                                                <motion.div className="group flex flex-col bg-white/50 backdrop-blur-xl border border-slate-200/60 rounded-[2rem] overflow-hidden hover:bg-[#1e293b] hover:border-accent-gold/30 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(29,53,87,0.15)] transition-all duration-500 hover:-translate-y-4 hover:scale-[1.02] h-full relative z-10">

                                                    <div className="relative aspect-[4/3] overflow-hidden">
                                                        <motion.img
                                                            src={prop.image}
                                                            alt={prop.title}
                                                            className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-out"
                                                        />
                                                        <div className="absolute top-5 right-5 flex flex-col gap-2 items-end">
                                                            <div className="bg-white/80 group-hover:bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 text-[9px] font-black uppercase tracking-[0.3em] text-[#1e293b] group-hover:text-white rounded-full transition-colors duration-500 shadow-sm">
                                                                {prop.category}
                                                            </div>
                                                            <div className={`${badgeColor} px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] rounded-full shadow-lg backdrop-blur-md`}>
                                                                {badgeText}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="p-8 space-y-8 flex-1 flex flex-col justify-between">
                                                        <div className="space-y-4 text-right">
                                                            <h3 className="text-2xl font-bold text-[#1e293b] tracking-tight group-hover:text-white transition-colors duration-500">
                                                                {prop.title}
                                                            </h3>
                                                            <div className="flex items-center justify-end gap-3 text-slate-500 group-hover:text-slate-300 transition-colors duration-500">
                                                                <span className="text-base font-light">{prop.location}</span>
                                                                <MapPin size={16} className="text-accent-gold" />
                                                            </div>
                                                        </div>

                                                        {/* التعديل 3: التفاصيل المتغيرة حسب نوع المعاملة */}
                                                        <div className="flex items-center justify-between pt-6 border-t border-slate-200/80 group-hover:border-white/10 transition-colors duration-500">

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

                                                            <div className="flex items-center gap-2 text-accent-gold font-bold text-[10px] uppercase tracking-[0.2em] group-hover:translate-x-[-5px] transition-transform duration-500 bg-accent-gold/10 p-2 rounded-full">
                                                                <ArrowUpRight size={18} />
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-accent-gold transition-all duration-500 group-hover:w-1/2 rounded-t-full opacity-0 group-hover:opacity-100" />
                                                </motion.div>
                                            </Link>
                                        </motion.div>
                                    );
                                })}
                            </motion.div>
                        ) : (
                            /* Empty State */
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="flex flex-col items-center justify-center py-40 text-center space-y-6"
                            >
                                <div className="p-10 bg-slate-50 border border-slate-200 rounded-full">
                                    <Ban size={64} className="text-slate-300" />
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-bold text-[#1e293b]">لم يتم العثور على نتائج</h3>
                                    <p className="text-slate-500 max-w-md mx-auto">
                                        جرب تغيير خيارات البحث أو الفلاتر لاستكشاف المزيد من الفرص العقارية.
                                    </p>
                                </div>
                                <button
                                    onClick={() => {
                                        setSearch(''); setCity('all-iraq'); setType('all'); setTransaction('all'); setPrice('all');
                                    }}
                                    className="text-accent-gold font-bold text-xs uppercase tracking-[0.4em] hover:text-[#0f172a] transition-colors"
                                >
                                    إعادة ضبط الفلاتر
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    );
}