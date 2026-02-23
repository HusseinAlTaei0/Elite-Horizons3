import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function LuxuryDivider() {
    const containerRef = useRef(null);

    // مراقبة حركة السكرول (النزول بالماوس)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // حركة تفاعلية: الشريط الأول يروح لليسار، والثاني يروح لليمين حسب السكرول
    const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
    const x2 = useTransform(scrollYProgress, [0, 1], ["-30%", "0%"]);

    return (
        <section
            ref={containerRef}
            className="relative w-full py-12 overflow-hidden bg-transparent select-none pointer-events-none flex flex-col justify-center"
        >
            {/* الشريط الأول (عربي - نمط الخط المفرغ الفخم Outline) */}
            <motion.div style={{ x: x1 }} className="flex whitespace-nowrap flex-nowrap items-center mb-2">
                {/* نكرر النص حتى يغطي الشاشات الكبيرة بدون ما ينقطع */}
                {[...Array(3)].map((_, i) => (
                    <h2
                        key={i}
                        className="text-[4rem] md:text-[6rem] lg:text-[8rem] font-black uppercase tracking-tighter mx-4 text-transparent transition-all"
                        style={{ WebkitTextStroke: '2px rgba(29, 53, 87, 0.1)' }} // لون كحلي شفاف جداً للإطار
                    >
                        آفاق النخبة ✧ فخامة حصرية ✧ استثمار آمن ✧
                    </h2>
                ))}
            </motion.div>

            {/* الشريط الثاني (إنجليزي - نمط النص الذهبي الشفاف) */}
            <motion.div style={{ x: x2 }} className="flex whitespace-nowrap flex-nowrap items-center">
                {[...Array(3)].map((_, i) => (
                    <h2
                        key={i}
                        className="text-[4rem] md:text-[6rem] lg:text-[8rem] font-black uppercase tracking-[0.1em] mx-4 text-accent-gold/10"
                    >
                        ELITE HORIZONS ✧ LUXURY ASSETS ✧ PREMIUM ✧
                    </h2>
                ))}
            </motion.div>

            {/* إضاءة ذهبية خفيفة جداً بالمنتصف لربط التصميم */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/3 h-1/2 bg-accent-gold/5 blur-[100px] rounded-full z-[-1]" />
        </section>
    );
}