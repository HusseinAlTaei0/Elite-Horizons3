import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin } from 'lucide-react';
import CustomDropdown from './CustomDropdown';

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

export default function Hero() {
    const [type, setType] = useState('all');
    const [city, setCity] = useState('all-iraq');
    const [transaction, setTransaction] = useState('all');
    const [price, setPrice] = useState('all');
    const [search, setSearch] = useState('');
    const navigate = useNavigate();

    const handleSearch = () => {
        const params = new URLSearchParams();
        if (type !== 'all') params.append('type', type);
        if (city !== 'all-iraq') params.append('city', city);
        if (transaction !== 'all') params.append('transaction', transaction);
        if (price !== 'all') params.append('price', price);
        if (search.trim() !== '') params.append('search', search);

        navigate(`/properties?${params.toString()}`);
    };

    return (
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-visible bg-transparent font-['Cairo']">
            {/* Cinematic Background */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <img
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80"
                    alt="Luxury Real Estate"
                    className="w-full h-full object-cover opacity-60 grayscale-[10%]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white/40" />
            </div>

            <div className="container-comfort relative z-10 flex flex-col items-center text-center">
                {/* Architectural Headline */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2 }}
                    className="mb-16 md:mb-24"
                >
                    <span className="text-accent-gold font-bold text-[10px] uppercase tracking-[0.8em] mb-8 block drop-shadow-2xl">
                        Elite Horizons Heritage
                    </span>
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-[#1e293b] tracking-tighter leading-none">
                        استثمر في <br />
                        <span className="text-accent-gold italic font-light">بصمة الخلود</span>
                    </h1>
                    <p className="mt-12 text-xl md:text-2xl text-slate-500 font-light max-w-4xl mx-auto leading-relaxed px-6">
                        بوابتك الحصرية لأفخم العقارات في العراق، حيث تلتقي العراقة بالحداثة في أرقى المجمعات الاستثمارية.
                    </p>
                </motion.div>

                {/* Floating Search Module - Elite Edition */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6, type: "spring", stiffness: 100, damping: 20 }}
                    className="w-full max-w-7xl relative z-[60] px-4 -mb-20 md:-mb-32 overflow-visible"
                >
                    {/* Light Frosted Glass Capsule */}
                    <div className="backdrop-blur-2xl bg-white/40 border border-white/20 rounded-[2.5rem] p-4 md:p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-visible">
                        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-6 items-center">

                            {/* City Select (الموقع) */}
                            <div className="md:border-l border-slate-100 px-2">
                                <CustomDropdown
                                    options={cityOptions}
                                    value={city}
                                    onChange={(opt) => setCity(opt.value)}
                                    placeholder="الموقع"
                                />
                            </div>

                            {/* Property Type Select (نوع العقار) */}
                            <div className="md:border-l border-slate-100 px-2">
                                <CustomDropdown
                                    options={propertyTypes}
                                    value={type}
                                    onChange={(opt) => setType(opt.value)}
                                    placeholder="نوع العقار"
                                />
                            </div>

                            {/* Transaction Type Select (نوع المعاملة) */}
                            <div className="md:border-l border-slate-100 px-2">
                                <CustomDropdown
                                    options={transactionTypes}
                                    value={transaction}
                                    onChange={(opt) => setTransaction(opt.value)}
                                    placeholder="نوع المعاملة"
                                />
                            </div>

                            {/* Price Range Select (نطاق السعر) */}
                            <div className="md:border-l border-slate-100 px-2">
                                <CustomDropdown
                                    options={priceRanges}
                                    value={price}
                                    onChange={(opt) => setPrice(opt.value)}
                                    placeholder="نطاق السعر"
                                />
                            </div>

                            {/* Search Jewel */}
                            <div className="px-2">
                                <motion.button
                                    onClick={handleSearch}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full h-full flex items-center justify-center gap-4 bg-gradient-to-r from-navy to-[#2a4a7c] text-light py-5 rounded-[1.5rem] font-black text-[11px] uppercase tracking-[0.4em] shadow-xl border border-white/10 hover:brightness-125 transition-all text-center"
                                >
                                    <span>ابحث الآن</span>
                                    <Search size={20} />
                                </motion.button>
                            </div>
                        </div>

                        {/* Subtle Visual Flow Line */}
                        <div className="mt-8 flex justify-center opacity-20">
                            <div className="h-px w-64 bg-gradient-to-r from-transparent via-accent-gold to-transparent" />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
