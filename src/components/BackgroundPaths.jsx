import { motion } from 'framer-motion';

export default function BackgroundPaths() {
    // التعديل 1: رفعنا نسبة وضوح الألوان (Opacity) حتى تبرز أكثر
    const paths = [
        { d: "M-10,20 C30,80 70,-10 110,50", color: "rgba(212, 175, 55, 0.6)" }, // ذهبي
        { d: "M-10,80 C40,20 60,120 110,40", color: "rgba(29, 53, 87, 0.4)" },  // كحلي
        { d: "M-10,50 C20,-20 80,120 110,60", color: "rgba(212, 175, 55, 0.5)" }, // ذهبي فاتح
        { d: "M-10,10 C50,50 50,50 110,90", color: "rgba(29, 53, 87, 0.3)" },   // كحلي فاتح
        { d: "M20,-10 C40,40 60,40 80,110", color: "rgba(212, 175, 55, 0.5)" },  // ذهبي عمودي
    ];

    return (
        // التعديل 2: غيرنا الـ z-index إلى z-[-1] حتى تبقى بالخلفية دايماً
        <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden bg-[#F8FAFC]">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {paths.map((path, index) => (
                    <motion.path
                        key={index}
                        d={path.d}
                        stroke={path.color}
                        strokeWidth="0.8" // التعديل 3: ضاعفنا السمك حتى تصير الخطوط بارزة وأنيقة
                        fill="none"
                        initial={{ strokeDasharray: "0 1000", strokeDashoffset: 0 }}
                        animate={{ strokeDasharray: ["0 1000", "1000 0"], strokeDashoffset: [0, -1000] }}
                        transition={{
                            duration: 25 + index * 5,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                    />
                ))}
            </svg>
        </div>
    );
}