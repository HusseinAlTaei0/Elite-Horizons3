import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom'; // <-- الإضافة هنا

const lifestyles = [
    {
        id: 1,
        title: 'القصور الملكية',
        subtitle: 'فخامة بلا حدود وتصاميم كلاسيكية استثنائية.',
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200'
    },
    {
        id: 2,
        title: 'الشقق البانورامية',
        subtitle: 'إطلالات ساحرة تعانق السحاب في قلب المدينة.',
        image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=1200'
    },
    {
        id: 3,
        title: 'الفيلات الحديثة',
        subtitle: 'تصاميم ذكية تدمج بين الطبيعة والتكنولوجيا.',
        image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200'
    },
    {
        id: 4,
        title: 'المحافظ الاستثمارية',
        subtitle: 'مجمعات تجارية وسكنية تضمن عوائد مستدامة.',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200'
    }
];

export default function EliteLifestyle() {
    const [active, setActive] = useState(1);

    return (
        <section className="py-12 md:py-16 relative z-10 w-full max-w-7xl mx-auto px-4 overflow-hidden">

            {/* Header */}
            <div className="flex flex-col items-center text-center mb-12 space-y-6">
                <span className="text-accent-gold font-bold text-[10px] uppercase tracking-[0.6em]">The Elite Lifestyle</span>
                <h2 className="text-4xl md:text-6xl font-black text-[#1e293b] tracking-tighter">
                    اكتشف <span className="text-accent-gold italic font-light">عالمنا</span>
                </h2>
            </div>

            {/* Interactive Accordion Gallery */}
            <div className="flex flex-col md:flex-row w-full h-[700px] md:h-[500px] gap-4">
                {lifestyles.map((item) => {
                    const isActive = active === item.id;

                    return (
                        <motion.div
                            key={item.id}
                            onMouseEnter={() => setActive(item.id)}
                            animate={{ flex: isActive ? 4 : 1 }}
                            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                            className="relative overflow-hidden rounded-[2rem] cursor-pointer group flex-1 border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
                        >
                            <motion.img
                                src={item.image}
                                alt={item.title}
                                className="absolute inset-0 w-full h-full object-cover"
                                animate={{
                                    scale: isActive ? 1.05 : 1.2,
                                    filter: isActive ? 'grayscale(0%)' : 'grayscale(40%)'
                                }}
                                transition={{ duration: 0.7, ease: "easeOut" }}
                            />

                            <div className={`absolute inset-0 transition-colors duration-700 ${isActive ? 'bg-gradient-to-t from-[#1e293b]/90 via-[#1e293b]/20 to-transparent' : 'bg-[#1e293b]/60'}`} />

                            <div className="absolute bottom-0 right-0 w-full p-6 md:p-8 text-right flex flex-col justify-end h-full">

                                {/* التعديل هنا: ربط الزر بصفحة العقارات */}
                                <motion.div
                                    animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
                                    transition={{ duration: 0.5, delay: isActive ? 0.2 : 0 }}
                                    className="mb-4 ml-auto"
                                >
                                    <Link to="/properties">
                                        <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-accent-gold shadow-lg hover:bg-accent-gold hover:text-[#1e293b] transition-all">
                                            <ArrowUpRight size={20} />
                                        </div>
                                    </Link>
                                </motion.div>

                                <div className="space-y-2">
                                    <h3 className="text-2xl md:text-3xl font-bold text-white whitespace-nowrap drop-shadow-md">
                                        {item.title}
                                    </h3>
                                    <motion.p
                                        animate={{
                                            opacity: isActive ? 1 : 0,
                                            height: isActive ? 'auto' : 0,
                                            marginTop: isActive ? '8px' : '0px'
                                        }}
                                        transition={{ duration: 0.4 }}
                                        className="text-slate-200 font-light overflow-hidden whitespace-nowrap"
                                    >
                                        {item.subtitle}
                                    </motion.p>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}