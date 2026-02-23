import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, MapPin, Phone, Globe } from 'lucide-react';

export default function Contact() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="bg-transparent pt-40"
        >
            <div className="container-comfort pb-32 font-['Cairo']">
                {/* Header Section */}
                <div className="flex flex-col items-center text-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="space-y-8"
                    >
                        <span className="text-accent-gold font-bold text-[10px] uppercase tracking-[0.6em] block text-center">Global Presence</span>
                        <h1 className="text-6xl md:text-8xl font-black text-[#1e293b] tracking-tighter leading-tight text-center">
                            تواصل مع <span className="text-accent-gold italic font-light">النخبة</span>
                        </h1>
                    </motion.div>

                    <div className="max-w-3xl mx-auto mt-10">
                        <p className="text-xl text-slate-500 font-light leading-relaxed">
                            نحن هنا لصياغة فصول جديدة في رحلتكم الاستثمارية. تواصل مع مستشارينا لتجربة عقارية تتسم بالوضوح والنتائج الاستثنائية.
                        </p>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

                    {/* Left Side: Interactive Info Cards (Takes 5 cols on lg) */}
                    <div className="lg:col-span-5 space-y-8 order-2 lg:order-1 flex flex-col h-full justify-between">

                        {/* Card 1: Baghdad Office */}
                        <motion.div
                            whileHover={{ y: -5, scale: 1.02 }}
                            className="group relative bg-white/60 backdrop-blur-xl border border-slate-200/50 p-10 rounded-[2rem] transition-all duration-500 hover:bg-[#1e293b] hover:border-accent-gold/30 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-2xl overflow-hidden text-right flex flex-col items-end"
                        >
                            <div className="absolute inset-0 bg-accent-gold/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="flex items-center gap-3 mb-6 relative z-10">
                                <span className="text-accent-gold text-[10px] font-black uppercase tracking-[0.5em]">Baghdad Office</span>
                                <MapPin size={18} className="text-accent-gold" />
                            </div>
                            <p className="text-2xl font-bold text-[#1e293b] group-hover:text-white transition-colors duration-500 relative z-10 leading-snug">
                                حي المنصور <br />
                                <span className="text-lg font-light text-slate-500 group-hover:text-slate-300 transition-colors duration-500">شارع الأميرات - البرج الذهبي</span>
                            </p>
                            <div className="absolute bottom-0 right-0 w-full h-1 bg-accent-gold transform scale-x-0 group-hover:scale-x-100 origin-right transition-transform duration-700" />
                        </motion.div>

                        {/* Card 2: Prestige Line */}
                        <motion.div
                            whileHover={{ y: -5, scale: 1.02 }}
                            className="group relative bg-white/60 backdrop-blur-xl border border-slate-200/50 p-10 rounded-[2rem] transition-all duration-500 hover:bg-[#1e293b] hover:border-accent-gold/30 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-2xl overflow-hidden text-right flex flex-col items-end"
                        >
                            <div className="absolute inset-0 bg-accent-gold/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="flex items-center gap-3 mb-6 relative z-10">
                                <span className="text-accent-gold text-[10px] font-black uppercase tracking-[0.5em]">Prestige Line</span>
                                <Phone size={18} className="text-accent-gold" />
                            </div>
                            <div className="space-y-2 relative z-10">
                                <p className="text-3xl font-bold text-[#1e293b] group-hover:text-white transition-colors duration-500 tracking-widest" dir="ltr">0770 000 0000</p>
                                <p className="text-lg font-light text-slate-500 group-hover:text-slate-300 transition-colors duration-500">concierge@elitehorizons.iq</p>
                            </div>
                            <div className="absolute bottom-0 right-0 w-full h-1 bg-accent-gold transform scale-x-0 group-hover:scale-x-100 origin-right transition-transform duration-700" />
                        </motion.div>

                        {/* Card 3: Service Scope */}
                        <motion.div
                            whileHover={{ y: -5, scale: 1.02 }}
                            className="group relative bg-white/60 backdrop-blur-xl border border-slate-200/50 p-10 rounded-[2rem] transition-all duration-500 hover:bg-[#1e293b] hover:border-accent-gold/30 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-2xl overflow-hidden text-right flex flex-col items-end"
                        >
                            <div className="absolute inset-0 bg-accent-gold/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="flex items-center gap-3 mb-6 relative z-10">
                                <span className="text-accent-gold text-[10px] font-black uppercase tracking-[0.5em]">Service Scope</span>
                                <Globe size={18} className="text-accent-gold" />
                            </div>
                            <p className="text-lg text-slate-500 group-hover:text-slate-300 transition-colors duration-500 font-light leading-relaxed relative z-10">
                                نحن نغطي كل ركن حيوي في العراق، من المراكز المالية في بغداد إلى آفاق الاستثمار في إقليم كردستان والبصرة.
                            </p>
                            <div className="absolute bottom-0 right-0 w-full h-1 bg-accent-gold transform scale-x-0 group-hover:scale-x-100 origin-right transition-transform duration-700" />
                        </motion.div>

                    </div>

                    {/* Right Side: The Contact Form (Takes 7 cols on lg) */}
                    <div className="lg:col-span-7 order-1 lg:order-2 bg-white/60 backdrop-blur-2xl p-10 md:p-14 rounded-[2.5rem] border border-slate-200/50 shadow-xl relative overflow-hidden min-h-[600px] flex flex-col justify-center">
                        <AnimatePresence mode="wait">
                            {!submitted ? (
                                <motion.div
                                    key="form"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="space-y-16"
                                >
                                    <div className="space-y-4 text-right">
                                        <h2 className="text-4xl font-black text-[#1e293b] tracking-tight">رسالة مباشرة</h2>
                                        <div className="h-[2px] w-16 bg-accent-gold ml-auto" />
                                    </div>

                                    <form onSubmit={handleSubmit} className="space-y-12">
                                        <div className="space-y-10 text-right" dir="rtl">
                                            {/* Name Input */}
                                            <div className="relative group">
                                                <input
                                                    required
                                                    type="text"
                                                    placeholder=" "
                                                    className="peer w-full bg-transparent border-b-2 border-slate-300 py-3 text-lg font-bold text-[#1e293b] outline-none focus:border-accent-gold transition-all"
                                                />
                                                <label className="absolute right-0 top-3 text-slate-400 text-xs font-black uppercase tracking-[0.2em] pointer-events-none transition-all peer-focus:-top-6 peer-focus:text-accent-gold peer-valid:-top-6 peer-valid:text-slate-400">الاسم الكامل</label>
                                            </div>

                                            {/* Email Input */}
                                            <div className="relative group">
                                                <input
                                                    required
                                                    type="email"
                                                    placeholder=" "
                                                    className="peer w-full bg-transparent border-b-2 border-slate-300 py-3 text-lg font-bold text-[#1e293b] outline-none focus:border-accent-gold transition-all"
                                                />
                                                <label className="absolute right-0 top-3 text-slate-400 text-xs font-black uppercase tracking-[0.2em] pointer-events-none transition-all peer-focus:-top-6 peer-focus:text-accent-gold peer-valid:-top-6 peer-valid:text-slate-400">البريد الإلكتروني</label>
                                            </div>

                                            {/* Message Textarea */}
                                            <div className="space-y-4 pt-4">
                                                <label className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] block pr-2">سبب التواصل</label>
                                                <textarea
                                                    required
                                                    rows={5}
                                                    className="w-full bg-white/50 border border-slate-200 rounded-2xl p-6 text-lg font-bold text-[#1e293b] outline-none focus:border-accent-gold focus:bg-white transition-all resize-none shadow-sm"
                                                ></textarea>
                                            </div>
                                        </div>

                                        {/* Submit Button */}
                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="group flex items-center justify-center gap-4 w-full py-6 bg-[#1e293b] text-accent-gold rounded-full font-black uppercase tracking-[0.5em] text-[11px] shadow-xl hover:bg-accent-gold hover:text-[#1e293b] transition-all duration-500"
                                        >
                                            <span>إرسال الاستفسار</span>
                                            <Send size={18} className="group-hover:-translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                        </motion.button>
                                    </form>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="flex flex-col items-center justify-center py-20 text-center space-y-8"
                                >
                                    <div className="p-8 bg-accent-gold/10 rounded-full text-accent-gold border border-accent-gold/20">
                                        <CheckCircle2 size={64} />
                                    </div>
                                    <div className="space-y-4">
                                        <h2 className="text-4xl font-bold text-[#1e293b] tracking-tight">شكراً لتواصلك</h2>
                                        <p className="text-slate-500 max-w-sm mx-auto font-light leading-relaxed">
                                            لقد تم استلام استفسارك بنجاح. سوف يتواصل معك أحد مستشاري النخبة خلال الـ 24 ساعة القادمة.
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => setSubmitted(false)}
                                        className="text-accent-gold font-bold text-xs uppercase tracking-[0.5em] hover:text-[#0f172a] transition-colors mt-8"
                                    >
                                        إرسال رسالة أخرى
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}