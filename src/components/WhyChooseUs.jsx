import { motion } from 'framer-motion';
import { ShieldCheck, Target, Award } from 'lucide-react';

const pillars = [
    {
        icon: ShieldCheck,
        title: 'مصداقية مؤسسية',
        description: 'نلتزم بأعلى معايير الشفافية القانونية لضمان أمان استثمارات نخبتنا العقارية.',
    },
    {
        icon: Target,
        title: 'دقة الاختيار',
        description: 'ننتقي العقارات التي تعيد تعريف معنى الفخامة والخصوصية لتناسب تطلعاتكم.',
    },
    {
        icon: Award,
        title: 'إرث من الإنجاز',
        description: 'عقود من الخبرة في إدارة وتطوير المحافظ العقارية الأكثر حصرية في العراق.',
    },
];

export default function WhyChooseUs() {
    return (
        <section className="section-comfort bg-transparent border-y border-slate-200/30">
            <div className="container-comfort">
                {/* Header */}
                <div className="flex flex-col items-center text-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <span className="text-accent-gold font-bold text-[10px] uppercase tracking-[0.6em] block">The Elite Difference</span>
                        <h2 className="text-5xl md:text-7xl font-bold text-slate-800 tracking-tighter leading-tight">
                            ركائز <span className="text-accent-gold italic font-light">التميز</span> لدينا
                        </h2>
                        <div className="max-w-2xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-accent-gold/30 to-transparent mt-12" />
                    </motion.div>
                </div>

                {/* Grid */}
                {/* ضفنا padding حتى نعطي مجال للبطاقات من تكبر */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 pb-10">
                    {pillars.map((pillar, idx) => {
                        const Icon = pillar.icon;
                        return (
                            <motion.div
                                key={pillar.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.2, duration: 1 }}
                                // التعديل السحري هنا: استخدام group للتحكم بالبطاقة بالكامل عند التأشير
                                className="group relative flex flex-col items-center text-center p-8 lg:p-12 rounded-[2.5rem] transition-all duration-500 ease-out hover:bg-[#1e293b] hover:shadow-[0_20px_40px_rgba(29,53,87,0.15)] hover:-translate-y-4 hover:scale-[1.03] cursor-default border border-transparent hover:border-accent-gold/20"
                            >
                                {/* Icon Container */}
                                <div className="relative mb-10">
                                    {/* توهج ذهبي يظهر فقط عند الهوفر */}
                                    <div className="absolute inset-0 bg-accent-gold/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                                    {/* المربع الزجاجي يتغير لونه وتكبر الأيقونة بداخله عند الهوفر */}
                                    <div className="relative h-28 w-28 flex items-center justify-center rounded-3xl bg-slate-900/5 backdrop-blur-xl border border-slate-200/30 group-hover:bg-white/10 group-hover:border-accent-gold/50 transition-all duration-500">
                                        <Icon size={44} strokeWidth={1.5} className="text-accent-gold transition-transform duration-500 group-hover:scale-110" />
                                    </div>
                                </div>

                                {/* Texts Container */}
                                <div className="space-y-4 z-10">
                                    {/* العنوان: رمادي داكن -> يتحول إلى أبيض عند الهوفر */}
                                    <h3 className="text-2xl font-bold text-slate-800 tracking-tight transition-colors duration-500 group-hover:text-white">
                                        {pillar.title}
                                    </h3>

                                    {/* الوصف: رمادي فاتح -> يتحول إلى رمادي مائل للأبيض عند الهوفر */}
                                    <p className="text-lg text-slate-500 font-light leading-relaxed transition-colors duration-500 group-hover:text-slate-300">
                                        {pillar.description}
                                    </p>
                                </div>

                                {/* خط ذهبي صغير يظهر أسفل البطاقة فقط عند الهوفر لإعطاء لمسة فخامة */}
                                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-accent-gold transition-all duration-500 group-hover:w-1/2 rounded-t-full opacity-0 group-hover:opacity-100" />
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}