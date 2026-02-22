import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Building2, ChevronDown, Phone } from 'lucide-react';

const navLinks = [
    { label: 'الرئيسية', href: '/' },
    { label: 'العقارات', href: '/properties' },
    { label: 'خدماتنا', href: '/services' },
    { label: 'اتصل بنا', href: '/contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [showContactModal, setShowContactModal] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
        setDropdownOpen(false);
        setShowContactModal(false);
    }, [location]);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed top-0 right-0 left-0 z-50 transition-all duration-700 ease-in-out pointer-events-auto ${scrolled
                ? 'py-3 bg-white/40 backdrop-blur-2xl border-b border-white/20 shadow-[0_8px_30px_rgb(0,0,0,0.04)]'
                : 'py-6 bg-transparent'
                }`}
        >
            {/* Billion-Dollar Corporate Container - Added relative for positioning context */}
            <div className="mx-auto max-w-[1400px] px-6 lg:px-12 flex items-center justify-between relative pointer-events-none" style={{ direction: 'rtl' }}>

                {/* 1. RIGHT SIDE: Logo (Elevated Z-index) */}
                <div className="relative z-50 flex-shrink-0 pointer-events-auto">
                    <Link to="/" className="flex items-center gap-3 group">
                        <motion.div
                            whileHover={{ rotate: 5, scale: 1.05 }}
                            className="flex h-11 w-11 items-center justify-center bg-[#1d3557] text-[#f8fafc] shadow-2xl border border-white/10 rounded-lg"
                        >
                            <Building2 size={24} />
                        </motion.div>
                        <div className="flex flex-col leading-tight">
                            <span className="text-xl font-bold text-[#1e293b] tracking-tighter">آفاق النخبة</span>
                            <span className="text-[10px] font-black text-[#64748b] tracking-[0.5em] uppercase mt-0.5 whitespace-nowrap">Elite Horizons</span>
                        </div>
                    </Link>
                </div>

                {/* 2. CENTER: Navigation (Absolute Centering - The Magic Fix) */}
                <div className="hidden lg:flex absolute inset-0 items-center justify-center pointer-events-none z-40">
                    <ul className="flex items-center gap-10 pointer-events-auto">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <NavLink
                                    to={link.href}
                                    className={({ isActive }) =>
                                        `relative text-[14px] font-bold tracking-wide transition-all duration-300 hover:text-[#1e293b] ${isActive ? 'text-[#1e293b]' : 'text-[#64748b]'}`
                                    }
                                >
                                    {({ isActive }) => (
                                        <>
                                            {link.label}
                                            {isActive && (
                                                <motion.div
                                                    layoutId="navDot"
                                                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-[#1e293b]"
                                                />
                                            )}
                                        </>
                                    )}
                                </NavLink>
                            </li>
                        ))}

                        {/* Area Dropdown */}
                        <li className="relative">
                            <button
                                onMouseEnter={() => setDropdownOpen(true)}
                                onMouseLeave={() => setDropdownOpen(false)}
                                className="flex items-center gap-1 text-[14px] font-bold text-[#64748b] hover:text-[#1e293b] transition-colors"
                            >
                                <span>المناطق</span>
                                <ChevronDown size={14} className={`transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`} />
                                <AnimatePresence>
                                    {dropdownOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                            className="absolute top-full -right-4 mt-2 w-48 pt-2"
                                        >
                                            <div className="bg-white/60 border border-white/20 shadow-xl backdrop-blur-3xl overflow-hidden rounded-xl">
                                                {[
                                                    { label: 'بغداد', val: 'baghdad' },
                                                    { label: 'أربيل', val: 'erbil' },
                                                    { label: 'البصرة', val: 'basra' },
                                                    { label: 'السليمانية', val: 'sulaymaniyah' }
                                                ].map((city) => (
                                                    <Link
                                                        key={city.val}
                                                        to={`/properties?city=${city.val}`}
                                                        className="block px-6 py-3 text-sm text-slate-500 hover:bg-slate-50 hover:text-[#1e293b] transition-colors text-right"
                                                    >
                                                        {city.label}
                                                    </Link>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </button>
                        </li>
                    </ul>
                </div>

                {/* 3. LEFT SIDE: Functional CTA (Elevated Z-index & Pointer Protection) */}
                <div className="relative z-[9998] flex items-center gap-4 lg:gap-8 flex-shrink-0 pointer-events-auto">
                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="p-2 text-[#1e293b] lg:hidden hover:text-[#1e293b]/80 transition-colors pointer-events-auto"
                    >
                        {mobileOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>

                    <div className="hidden lg:flex items-center gap-6 border-r border-white/5 pr-6 pointer-events-auto">
                        <div className="flex flex-col items-end leading-none">
                            <span className="text-[10px] font-bold text-[#64748b] uppercase tracking-widest mb-1">دعم كبار الشخصيات</span>
                            <span dir="ltr" className="text-sm font-black text-[#1e293b] tracking-wider">0770 000 0000</span>
                        </div>

                        {/* CTA Button */}
                        <motion.button
                            onClick={() => setShowContactModal(true)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="relative z-[9999] translate-y-10 overflow-hidden bg-gradient-to-r from-[#1d3557] to-[#2a4a7c] text-white px-8 py-2.5 rounded-full text-[12px] font-bold uppercase tracking-[0.2em] shadow-lg shadow-[#1d3557]/40 hover:shadow-[#1d3557]/60 transition-all whitespace-nowrap cursor-pointer pointer-events-auto"
                        >
                            <span className="relative z-10">عرض عقارك</span>
                            <motion.div
                                animate={{ opacity: [0, 1, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="absolute inset-0 rounded-full bg-white/10 blur-sm"
                            />
                        </motion.button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full right-4 left-4 mt-2 bg-white/60 border border-white/20 rounded-3xl overflow-hidden lg:hidden shadow-2xl backdrop-blur-2xl px-8 py-10"
                    >
                        <ul className="flex flex-col gap-6 text-right">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <NavLink
                                        to={link.href}
                                        className="block text-2xl font-bold text-slate-500 hover:text-[#1e293b] tracking-tighter"
                                    >
                                        {link.label}
                                    </NavLink>
                                </li>
                            ))}
                            <li className="pt-8 border-t border-white/5">
                                <button
                                    onClick={() => {
                                        setMobileOpen(false);
                                        setShowContactModal(true);
                                    }}
                                    className="w-full bg-gradient-to-r from-[#1d3557] to-[#2a4a7c] text-white py-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.4em] shadow-lg"
                                >
                                    عرض عقارك
                                </button>
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Listing/Contact Modal (Kept exactly as you designed it) */}
            <AnimatePresence>
                {showContactModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowContactModal(false)}
                            className="absolute inset-0 bg-[#1e293b]/10 backdrop-blur-2xl"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative w-full max-w-sm bg-white/60 border border-white/20 p-10 rounded-[2.5rem] shadow-2xl text-center font-['Cairo'] backdrop-blur-2xl"
                        >
                            <button
                                onClick={() => setShowContactModal(false)}
                                className="absolute top-6 left-6 text-slate-300 hover:text-[#1e293b] transition-colors"
                            >
                                <X size={24} />
                            </button>

                            <div className="flex flex-col items-center space-y-6">
                                <div className="w-16 h-16 bg-[#1d3557]/20 rounded-full flex items-center justify-center text-[#f8fafc] border border-white/10">
                                    <Phone size={32} />
                                </div>
                                <div className="space-y-2">
                                    <h2 className="text-2xl font-bold text-[#1e293b]">خدمة إدراج العقارات</h2>
                                    <p className="text-slate-500 text-sm leading-relaxed">
                                        هذه الخدمة متاحة حصرياً لعملائنا المميزين. يرجى التواصل مع قسم إدارة الأصول مباشرة لإدراج عقارك.
                                    </p>
                                </div>
                                <div className="w-full pt-4 space-y-3">
                                    <a
                                        href="tel:07700000000"
                                        className="block w-full bg-gradient-to-r from-[#1d3557] to-[#2a4a7c] text-white py-4 rounded-xl font-bold text-sm tracking-widest hover:brightness-110 transition-all shadow-lg shadow-[#1d3557]/30"
                                    >
                                        اتصل الآن
                                    </a>
                                    <button
                                        onClick={() => setShowContactModal(false)}
                                        className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] hover:text-[#1e293b] transition-colors"
                                    >
                                        لاحقاً
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}