import { motion } from 'framer-motion';
import { Briefcase, ShieldCheck, TrendingUp, Target, Scale, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const premiumServices = [
    {
        title: 'وساطة عقارية فاخرة',
        englishTitle: 'Luxury Brokerage',
        desc: 'شراء وبيع العقارات الفاخرة في بغداد وأربيل بأعلى معايير السرية والاحترافية.',
        icon: Briefcase,
    },
    {
        title: 'إدارة الأملاك الشاملة',
        englishTitle: 'Property Management',
        desc: 'إدارة شاملة للميادين السكنية والتجارية وضمان العوائد الاستثمارية المستدامة.',
        icon: ShieldCheck,
    },
    {
        title: 'استشارات استثمارية',
        englishTitle: 'Investment Consulting',
        desc: 'صياغة استراتيجيات استثمارية مبنية على بيانات السوق لتحقيق أقصى قدر من الأرباح.',
        icon: TrendingUp,
    },
    {
        title: 'التقييم العقاري المعتمد',
        englishTitle: 'Certified Valuation',
        desc: 'تقييم دقيق للأصول العقارية وفقاً للمعايير العالمية والمحلية المعتمدة.',
        icon: Target,
    },
    {
        title: 'الدعم القانوني والتوثيق',
        englishTitle: 'Legal Support',
        desc: 'تسهيل كافة المعاملات القانونية والتوثيق العقاري لضمان حقوق كافة الأطراف.',
        icon: Scale,
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
};

const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: { type: "spring", stiffness: 100, damping: 20 }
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
                                // التعديل 1: الكارت يتحول من زجاجي فاتح إلى كحلي داكن ويرتفع للأعلى
                                className={`group relative bg-white/60 backdrop-blur-xl border border-slate-200/50 rounded-[2.5rem] overflow-hidden p-12 flex flex-col justify-between min-h-[400px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-500 hover:bg-[#1e293b] hover:border-accent-gold/30 hover:shadow-[0_20px_40px_rgba(29,53,87,0.15)] hover:-translate-y-4 hover:scale-[1.02] cursor-pointer ${isWide ? 'md:col-span-3' : 'md:col-span-2'}`}
                            >
                                {/* توهج خلفي ناعم يظهر فقط عند الهوفر */}
                                <div className="absolute inset-0 bg-accent-gold/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                                {/* Content Top */}
                                <div className="relative z-10 space-y-8 transition-transform duration-500 group-hover:-translate-y-2">
                                    <div className="flex items-start justify-between">
                                        {/* التعديل 2: مربع الأيقونة يقلب أبيض شفاف مع نبضة (Scale) وتوهج */}
                                        <div className="p-5 rounded-3xl bg-slate-50 text-accent-gold border border-slate-100 group-hover:bg-white/10 group-hover:border-accent-gold/50 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.2)] transition-all duration-500">
                                            <Icon size={40} strokeWidth={1.5} />
                                        </div>
                                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 group-hover:text-slate-400/80 transition-colors duration-500 flex items-center gap-2">
                                            {service.englishTitle}
                                            <div className="h-px w-8 bg-slate-200 group-hover:bg-slate-700 transition-colors duration-500" />
                                        </span>
                                    </div>

                                    {/* التعديل 3: العنوان الرئيسي ينقلب أبيض عند الهوفر */}
                                    <h3 className="text-3xl lg:text-4xl font-bold text-[#1e293b] tracking-tight group-hover:text-white transition-colors duration-500 text-right">
                                        {service.title}
                                    </h3>
                                </div>

                                {/* Hover Reveal Content */}
                                {/* التعديل 4: الوصف جان مخفي، هسه سويته يكون موجود بس لونه يتغير للوضوح */}
                                <div className="relative z-10 space-y-10 mt-6">
                                    <p className="text-lg text-slate-500 group-hover:text-slate-300 transition-colors duration-500 leading-relaxed font-light text-right">
                                        {service.desc}
                                    </p>

                                    {/* السهم يظهر فقط عند الهوفر */}
                                    <div className="flex items-center justify-end gap-3 text-accent-gold opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                                        <span className="text-[10px] font-black uppercase tracking-[0.4em]">اكتشف الخدمة</span>
                                        <ArrowLeft size={16} />
                                    </div>
                                </div>

                                {/* Interactive Glow Bottom - الخط الذهبي الجميل مالتك */}
                                <div className="absolute bottom-0 right-0 w-full h-[4px] bg-accent-gold transform scale-x-0 group-hover:scale-x-100 origin-right transition-transform duration-700 ease-out" />
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Snappy Bottom Navigation */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="mt-32 pt-20 border-t border-slate-200/50 flex flex-col md:flex-row items-center justify-between gap-12"
                >
                    <div className="flex items-center gap-6">
                        <div className="h-3 w-3 rounded-full bg-accent-gold animate-pulse" />
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-[0.5em]">Ready for Consultation</span>
                    </div>

                    <Link to="/contact">
                        {/* زر عصري يقلب كحلي -> ذهبي */}
                        <motion.button
                            whileHover={{ scale: 1.05, x: -10 }}
                            whileTap={{ scale: 0.95 }}
                            className="group flex items-center gap-8 bg-[#1e293b] border border-accent-gold/30 px-12 py-6 rounded-full text-accent-gold transition-all hover:bg-accent-gold hover:text-[#1e293b] shadow-xl"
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