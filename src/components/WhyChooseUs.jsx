import { motion } from 'framer-motion';
import { ShieldCheck, Target, Award, Globe } from 'lucide-react';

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
        <section className="section-comfort bg-[#0f1724] border-y border-white/5">
            <div className="container-comfort">
                {/* Creative Header Spacing */}
                <div className="flex flex-col items-center text-center mb-32">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <span className="text-accent-gold font-bold text-[10px] uppercase tracking-[0.6em] block">The Elite Difference</span>
                        <h2 className="text-5xl md:text-7xl font-bold text-light tracking-tighter leading-tight">
                            ركائز <span className="text-accent-gold italic font-light">التميز</span> لدينا
                        </h2>
                        <div className="max-w-2xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-accent-gold/30 to-transparent mt-12" />
                    </motion.div>
                </div>

                {/* Spacious 3-Column Feature Grid (gap-16) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24">
                    {pillars.map((pillar, idx) => {
                        const Icon = pillar.icon;
                        return (
                            <motion.div
                                key={pillar.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.2, duration: 1 }}
                                className="group flex flex-col items-center text-center space-y-10"
                            >
                                {/* Large Elegant Icon Container */}
                                <div className="relative">
                                    <div className="absolute inset-0 bg-accent-gold/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                                    <div className="relative h-28 w-28 flex items-center justify-center rounded-3xl bg-navy border border-white/10 group-hover:border-accent-gold/40 transition-all duration-700 shadow-2xl">
                                        <Icon size={44} strokeWidth={1.5} className="text-accent-gold/80" />
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <h3 className="text-2xl font-bold text-light tracking-tight mb-4">
                                        {pillar.title}
                                    </h3>
                                    <p className="text-lg text-light-muted/80 font-light leading-relaxed px-4">
                                        {pillar.description}
                                    </p>
                                </div>

                                {/* Vertical Rhythm Accent */}
                                <div className="h-12 w-[1px] bg-accent-gold/20" />
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
