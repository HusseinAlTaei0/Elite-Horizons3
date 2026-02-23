import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#0f172a] font-['Cairo']">

            {/* 1. الصورة الكاملة مع أنيميشن الظهور الضبابي (Blur Reveal) */}
            <motion.div
                // نبدأ بشفافية 0، زوم خفيف جداً 1.02 (حتى ما تبين حواف بيضاء)، وضبابية 8px
                initial={{ opacity: 0, scale: 1.02, filter: 'blur(8px)' }}
                // نستقر على الوضوح التام والحجم الطبيعي
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                // توقيت بطيء (2.5 ثانية) وانسيابي جداً لراحة العين
                transition={{ duration: 2.5, ease: [0.25, 0.1, 0.25, 1] }}
                className="absolute inset-0 z-0 w-full h-full"
            >
                <img
                    src="/hero-design.png"
                    alt="آفاق النخبة - ELITE HORIZONS"
                    className="w-full h-full object-cover object-center"
                />
            </motion.div>

            {/* 2. تظليل علوي للـ Navbar لضمان بروز اللوجو والقائمة */}
            <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-black/40 via-transparent to-transparent z-10 pointer-events-none"></div>

            {/* 3. مؤشر النزول (Scroll) - يظهر بهدوء بعد اكتمال وضوح الصورة */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 0.8, y: 0 }}
                // يتأخر ثانية ونص حتى نعطي مجال للصورة تاخذ حقها بالظهور
                transition={{ delay: 1.5, duration: 1.5, ease: "easeOut" }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white z-20 flex flex-col items-center"
            >
                {/* خط عمودي مع حركة تنفس (Opacity) هادئة جداً */}
                <motion.div
                    animate={{ opacity: [0.3, 0.8, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="w-px h-12 bg-white mb-3"
                ></motion.div>

                <span className="text-[10px] uppercase tracking-[0.5em] font-bold opacity-90 drop-shadow-md">
                    Scroll
                </span>
            </motion.div>

        </section>
    );
}