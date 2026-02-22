import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Send, CheckCircle2 } from 'lucide-react';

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
            <div className="container-comfort pb-32">
                {/* Anti-Overlap Header Section */}
                <div className="flex flex-col items-center text-center mb-32">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="space-y-8"
                    >
                        <span className="text-accent-gold font-bold text-[10px] uppercase tracking-[0.6em] block text-center">Global Presence</span>
                        <h1 className="text-6xl md:text-8xl font-bold text-[#1e293b] tracking-tighter leading-tight text-center">
                            تواصل مع <span className="text-accent-gold italic font-light">النخبة</span>
                        </h1>
                    </motion.div>

                    <div className="max-w-3xl mx-auto mt-12">
                        <p className="text-xl text-slate-500 font-light leading-relaxed">
                            نحن هنا لصياغة فصول جديدة في رحلتكم الاستثمارية. تواصل مع مستشارينا لتجربة عقارية تتسم بالوضوح والنتائج الاستثنائية.
                        </p>
                    </div>
                </div>

                {/* Surgical Two-Column Spacing (gap-40) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-40 items-start">

                    {/* Clinical Info Cluster - Absolute RTL alignment */}
                    <div className="space-y-24 order-2 lg:order-1">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 text-right">
                            <div className="space-y-8">
                                <span className="text-accent-gold text-[10px] font-black uppercase tracking-[0.5em] block">Baghdad Office</span>
                                <p className="text-2xl font-light text-[#1e293b] leading-snug">
                                    حي المنصور <br />
                                    شارع الأميرات - البرج الذهبي
                                </p>
                            </div>
                            <div className="space-y-8">
                                <span className="text-accent-gold text-[10px] font-black uppercase tracking-[0.5em] block">Prestige Line</span>
                                <div className="space-y-4">
                                    <p className="text-2xl font-bold text-[#1e293b] tracking-widest" dir="ltr">0770 000 0000</p>
                                    <p className="text-xl font-light text-slate-400">concierge@elitehorizons.iq</p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-24 border-t border-slate-100 space-y-10 text-right">
                            <span className="text-accent-gold text-[10px] font-bold uppercase tracking-[0.5em] block">Service Scope</span>
                            <p className="text-xl text-slate-500 font-light leading-relaxed">
                                نحن نغطي كل ركن حيوي في العراق، من المراكز المالية في بغداد إلى آفاق الاستثمار في إقليم كردستان والبصرة.
                            </p>
                        </div>
                    </div>

                    {/* Calm Luxury Interaction Form */}
                    <div className="order-1 lg:order-2 space-y-20 bg-white/40 backdrop-blur-2xl p-12 md:p-16 rounded-3xl border border-white/20 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden min-h-[500px]">
                        <AnimatePresence mode="wait">
                            {!submitted ? (
                                <motion.div
                                    key="form"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="space-y-20"
                                >
                                    <div className="space-y-6">
                                        <h2 className="text-4xl font-bold text-[#1e293b] tracking-tight italic">رسالة مباشرة</h2>
                                        <div className="h-[1px] w-24 bg-accent-gold/40" />
                                    </div>

                                    <form onSubmit={handleSubmit} className="space-y-16">
                                        <div className="space-y-12 text-right" dir="rtl">
                                            <div className="relative group">
                                                <input
                                                    required
                                                    type="text"
                                                    placeholder=" "
                                                    className="peer w-full bg-transparent border-b-2 border-slate-100 py-4 text-lg font-medium text-[#1e293b] outline-none focus:border-accent-gold transition-all"
                                                />
                                                <label className="absolute right-0 top-4 text-slate-400 text-xs font-black uppercase tracking-[0.3em] pointer-events-none transition-all peer-focus:-top-6 peer-focus:text-accent-gold">الاسم الكامل</label>
                                            </div>
                                            <div className="relative group">
                                                <input
                                                    required
                                                    type="email"
                                                    placeholder=" "
                                                    className="peer w-full bg-transparent border-b-2 border-slate-100 py-4 text-lg font-medium text-[#1e293b] outline-none focus:border-accent-gold transition-all"
                                                />
                                                <label className="absolute right-0 top-4 text-slate-400 text-xs font-black uppercase tracking-[0.3em] pointer-events-none transition-all peer-focus:-top-6 peer-focus:text-accent-gold">البريد الإلكتروني</label>
                                            </div>
                                            <div className="space-y-6">
                                                <label className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em] block pr-2">سبب التواصل</label>
                                                <textarea
                                                    required
                                                    rows="4"
                                                    className="w-full bg-[#FDFCF8] border border-slate-100 rounded-2xl p-6 text-lg font-medium text-[#1e293b] outline-none focus:border-accent-gold transition-all resize-none shadow-sm"
                                                ></textarea>
                                            </div>
                                        </div>

                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="group flex items-center justify-center gap-6 w-full py-6 bg-accent-gold text-dark rounded-full font-black uppercase tracking-[0.6em] text-[10px] shadow-2xl hover:bg-accent-gold-light transition-all duration-700"
                                        >
                                            <span>إرسال الاستفسار</span>
                                            <Send size={18} />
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
                                        className="text-accent-gold font-bold text-xs uppercase tracking-[0.5em] hover:text-[#0f172a] transition-colors"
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
