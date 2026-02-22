import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { MapPin, ArrowUpRight, Search, Filter, Ban } from 'lucide-react';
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

const transactionTypes = [
    { label: 'كل العمليات', value: 'all' },
    { label: 'بيع', value: 'sale' },
    { label: 'شراء', value: 'buy' },
    { label: 'تأجير', value: 'rent' },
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

    // Update state if query params change (e.g. from Hero search)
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

                    {/* Advanced Filter Bar - Elite Horizontal Row */}
                    <div className="mt-16 w-full max-w-7xl mx-auto space-y-8 relative z-[60] overflow-visible">
                        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-4 items-end p-4 bg-white/40 border border-white/20 rounded-3xl backdrop-blur-2xl overflow-visible shadow-[0_8px_30px_rgb(0,0,0,0.04)]">

                            {/* الموقع */}
                            <div className="space-y-2">
                                <CustomDropdown
                                    options={cityOptions}
                                    value={city}
                                    onChange={(opt) => setCity(opt.value)}
                                    placeholder="الموقع"
                                />
                            </div>

                            {/* نوع العقار */}
                            <div className="space-y-2">
                                <CustomDropdown
                                    options={propertyTypes}
                                    value={type}
                                    onChange={(opt) => setType(opt.value)}
                                    placeholder="نوع العقار"
                                />
                            </div>

                            {/* نوع المعاملة */}
                            <div className="space-y-2">
                                <CustomDropdown
                                    options={transactionTypes}
                                    value={transaction}
                                    onChange={(opt) => setTransaction(opt.value)}
                                    placeholder="نوع المعاملة"
                                />
                            </div>

                            {/* نطاق السعر */}
                            <div className="space-y-2">
                                <CustomDropdown
                                    options={priceRanges}
                                    value={price}
                                    onChange={(opt) => setPrice(opt.value)}
                                    placeholder="نطاق السعر"
                                />
                            </div>

                            {/* Search Keyword & Reset */}
                            <div className="space-y-2 relative group">
                                <div className="absolute right-4 top-[3.25rem] -translate-y-1/2 ">
                                    <Search size={14} className="text-slate-400 group-hover:text-accent-gold transition-colors" />
                                </div>
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="كلمة البحث..."
                                    className="w-full bg-slate-50/50 border border-slate-100 py-3.5 pr-10 pl-4 rounded-xl text-sm font-bold text-[#1e293b] placeholder:text-slate-300 outline-none focus:border-accent-gold/50 transition-all text-right"
                                />
                            </div>
                        </div>

                        {/* Result Meta */}
                        <div className="flex items-center justify-between px-6">
                            <div className="flex items-center gap-3">
                                <div className="h-px w-8 bg-accent-gold/30" />
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                    {filteredProperties.length} عقار مطابق لتطلعاتك
                                </span>
                            </div>
                            {(search || city !== 'all-iraq' || type !== 'all' || transaction !== 'all' || price !== 'all') && (
                                <button
                                    onClick={() => {
                                        setSearch('');
                                        setCity('all-iraq');
                                        setType('all');
                                        setTransaction('all');
                                        setPrice('all');
                                    }}
                                    className="text-[9px] font-black text-accent-gold uppercase tracking-widest hover:text-[#0f172a] transition-colors flex items-center gap-2"
                                >
                                    إعادة ضبط المرشحات <Ban size={10} />
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Property Grid with AnimatePresence for Filter Transitions */}
                <div className="relative min-h-[400px]">
                    <AnimatePresence mode="popLayout">
                        {filteredProperties.length > 0 ? (
                            <motion.div
                                layout
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14"
                            >
                                {filteredProperties.map((prop, idx) => (
                                    <motion.div
                                        layout
                                        key={prop.id}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.5 }}
                                    >
                                        <Link to={`/property/${prop.id}`}>
                                            <motion.div className="group flex flex-col bg-white/60 border border-white/20 rounded-2xl overflow-hidden hover:border-accent-gold/20 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-700 h-full relative z-10 backdrop-blur-xl">
                                                <div className="relative aspect-[4/3] overflow-hidden">
                                                    <motion.img
                                                        whileHover={{ scale: 1.1 }}
                                                        transition={{ duration: 1.5 }}
                                                        src={prop.image}
                                                        alt={prop.title}
                                                        className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-1000"
                                                    />
                                                    <div className="absolute top-5 right-5 flex flex-col gap-2 items-end">
                                                        <div className="bg-white/40 backdrop-blur-2xl border border-white/10 px-4 py-1.5 text-[9px] font-black uppercase tracking-[0.3em] text-accent-gold rounded-full shadow-sm">
                                                            {prop.category}
                                                        </div>
                                                        {prop.status && (
                                                            <div className="bg-accent-gold text-dark px-3 py-1 text-[8px] font-black uppercase tracking-[0.2em] rounded-full shadow-2xl">
                                                                {prop.status}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="p-8 space-y-8 flex-1 flex flex-col justify-between">
                                                    <div className="space-y-4 text-right">
                                                        <h3 className="text-2xl font-bold text-[#1e293b] tracking-tight group-hover:text-accent-gold transition-colors duration-500">
                                                            {prop.title}
                                                        </h3>
                                                        <div className="flex items-center justify-end gap-3 text-slate-500">
                                                            <span className="text-base font-light">{prop.location}</span>
                                                            <MapPin size={16} className="text-accent-gold" />
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                                                        <div className="flex flex-col items-start leading-none">
                                                            <span className="text-3xl font-bold text-[#1e293b] tracking-tighter">{prop.price}</span>
                                                            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">Investment Value</span>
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
                                    </motion.div>
                                ))}
                            </motion.div>
                        ) : (
                            /* Empty State */
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="flex flex-col items-center justify-center py-40 text-center space-y-6"
                            >
                                <div className="p-10 bg-slate-50 border border-slate-100 rounded-full">
                                    <Ban size={64} className="text-accent-gold/20" />
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-bold text-[#1e293b]">لم يتم العثور على نتائج</h3>
                                    <p className="text-slate-500 max-w-md mx-auto">
                                        جرب تغيير خيارات البحث أو الفلاتر لاستكشاف المزيد من الفرص العقارية.
                                    </p>
                                </div>
                                <button
                                    onClick={() => {
                                        setSearch('');
                                        setCity('all-iraq');
                                        setType('all');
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
