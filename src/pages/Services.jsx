import { motion } from 'framer-motion';
import { Briefcase, ShieldCheck, TrendingUp, Target, Scale, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const premiumServices = [
    {
        title: 'وساطة عقارية فاخرة',
        englishTitle: 'Luxury Brokerage',
        desc: 'شراء وبيع العقارات الفاخرة في بغداد وأربيل بأعلى معايير السرية والاحترافية.',
        icon: Briefcase,
        color: 'from-blue-500/10 to-transparent'
    },
    {
        title: 'إدارة الأملاك الشاملة',
        englishTitle: 'Property Management',
        desc: 'إدارة شاملة للميادين السكنية والتجارية وضمان العوائد الاستثمارية المستدامة.',
        icon: ShieldCheck,
        color: 'from-emerald-500/10 to-transparent'
    },
    {
        title: 'استشارات استثمارية',
        englishTitle: 'Investment Consulting',
        desc: 'صياغة استراتيجيات استثمارية مبنية على بيانات السوق لتحقيق أقصى قدر من الأرباح.',
        icon: TrendingUp,
        color: 'from-amber-500/10 to-transparent'
    },
    {
        title: 'التقييم العقاري المعتمد',
        englishTitle: 'Certified Valuation',
        desc: 'تقييم دقيق للأصول العقارية وفقاً للمعايير العالمية والمحلية المعتمدة.',
        icon: Target,
        color: 'from-purple-500/10 to-transparent'
    },
    {
        title: 'الدعم القانوني والتوثيق',
        englishTitle: 'Legal Support',
        desc: 'تسهيل كافة المعاملات القانونية والتوثيق العقاري لضمان حقوق كافة الأطراف.',
        icon: Scale,
        color: 'from-red-500/10 to-transparent'
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2
        }
    }
};

const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: {
            type: "spring",
            stiffness: 100,
            damping: 20
        }
    }
};

export default function Services() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="bg-transparent min-h-screen pt-40 pb-32"
        >
            <div className="container-comfort font-['Cairo']">
                {/* Majestic Header */}
                <header className="flex flex-col items-center text-center mb-32 space-y-8">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="space-y-4"
                    >
                        <span className="text-accent-gold font-bold text-[10px] uppercase tracking-[1em] block mb-4">Mastering Excellence</span>
                        <h1 className="text-6xl md:text-8xl font-black text-[#1e293b] tracking-tighter leading-tight">
                            نصيغ معايير <span className="text-accent-gold italic font-light">التميز</span>
                        </h1>
                        <p className="max-w-3xl mx-auto text-xl text-slate-500 font-light leading-relaxed mt-12">
                            نحن لا نقدم خدمات فحسب، بل نبني مستقبلاً مستداماً لأصولك العقارية من خلال خبرة عالمية ورؤية محلية ثاقبة.
                        </p>
                    </motion.div>
                </header>

                {/* Interactive Glassmorphic Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-6 gap-8 lg:gap-12"
                >
                    {premiumServices.map((service, idx) => {
                        const Icon = service.icon;
                        const isWide = idx < 2;

                        return (
                            <motion.div
                                key={service.title}
                                variants={itemVariants}
                                layout
                                whileHover={{ scale: 1.02, y: -5 }}
                                className={`group relative bg-white/70 backdrop-blur-xl border border-white/40 rounded-[2.5rem] overflow-hidden p-12 flex flex-col justify-between min-h-[400px] shadow-xl shadow-slate-200/50 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(29,53,87,0.1)] ${isWide ? 'md:col-span-3' : 'md:col-span-2'}`}
                            >
                                {/* Static Background Accent */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-20 group-hover:opacity-40 transition-opacity duration-700`} />

                                {/* Content Top */}
                                <div className="relative z-10 space-y-8">
                                    <div className="flex items-start justify-between">
                                        <div className="p-6 bg-slate-50 rounded-3xl text-accent-gold border border-slate-100 group-hover:border-accent-gold/40 transition-colors duration-500">
                                            <Icon size={48} strokeWidth={1} />
                                        </div>
                                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 flex items-center gap-2">
                                            {service.englishTitle}
                                            <div className="h-px w-8 bg-slate-100" />
                                        </span>
                                    </div>

                                    <h3 className="text-4xl font-bold text-[#0f172a] tracking-tight group-hover:text-accent-gold transition-colors duration-500 text-right">
                                        {service.title}
                                    </h3>
                                </div>

                                {/* Hover Reveal Content */}
                                <div className="relative z-10 space-y-10 group-hover:translate-y-0 translate-y-4 transition-transform duration-700">
                                    <p className="text-xl text-slate-500 group-hover:text-[#0f172a] transition-colors duration-700 leading-relaxed font-light text-right opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all">
                                        {service.desc}
                                    </p>

                                    <div className="flex items-center justify-end gap-4 text-accent-gold opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                                        <span className="text-[10px] font-black uppercase tracking-[0.4em]">اكتشف المزيد</span>
                                        <ArrowLeft size={16} />
                                    </div>
                                </div>

                                {/* Interactive Glow Bottom */}
                                <div className="absolute bottom-0 left-0 w-full h-[6px] bg-accent-gold transform scale-x-0 group-hover:scale-x-100 origin-right transition-transform duration-1000 ease-out" />
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Snappy Bottom Navigation */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="mt-32 pt-20 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-12"
                >
                    <div className="flex items-center gap-6">
                        <div className="h-3 w-3 rounded-full bg-accent-gold animate-pulse" />
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-[0.5em]">Ready for Consultation</span>
                    </div>

                    <Link to="/contact">
                        <motion.button
                            whileHover={{ scale: 1.05, x: -10 }}
                            whileTap={{ scale: 0.95 }}
                            className="group flex items-center gap-8 bg-white border border-slate-200 px-12 py-6 rounded-full text-[#0f172a] transition-all hover:bg-accent-gold hover:text-white"
                        >
                            <span className="text-[10px] font-black uppercase tracking-[0.8em]">Start Strategy Session</span>
                            <Briefcase size={20} className="group-hover:rotate-12 transition-transform" />
                        </motion.button>
                    </Link>
                </motion.div>
            </div>
        </motion.div>
    );
}
