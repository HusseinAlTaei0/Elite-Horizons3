import { motion } from 'framer-motion';

export default function BackgroundPaths() {
    const paths = [
        "M-100,200 C150,100 350,300 600,200 S850,100 1100,200",
        "M-100,400 C200,300 400,500 700,400 S1000,300 1300,400",
        "M-100,600 C250,500 450,700 800,600 S1150,500 1500,600",
        "M-200,800 C300,700 500,900 900,800 S1300,700 1700,800",
        "M1200,-100 C1100,150 1300,350 1200,600 S1100,850 1200,1100",
        "M200,-100 C100,200 300,400 200,700 S100,1000 200,1300",
    ];

    return (
        <div className="fixed inset-0 z-[-5] overflow-hidden pointer-events-none bg-[#FDFCF8]">
            <svg
                viewBox="0 0 1440 900"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full opacity-80"
                preserveAspectRatio="xMidYMid slice"
            >
                {paths.map((path, i) => (
                    <motion.path
                        key={i}
                        d={path}
                        stroke={i % 2 === 0 ? "rgba(29, 53, 87, 0.2)" : "rgba(212, 175, 55, 0.35)"}
                        strokeWidth="2"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{
                            pathLength: [0, 1, 0],
                            opacity: [0, 1, 0],
                            pathOffset: [0, 0.2, 0.5]
                        }}
                        transition={{
                            duration: 12 + i * 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: i * 1.5
                        }}
                    />
                ))}
            </svg>

            {/* Soft Ambient Glows (Light Mode) */}
            <div className="absolute top-[10%] left-[20%] w-[40%] h-[40%] bg-[#1d3557]/3 blur-[120px] rounded-full" />
            <div className="absolute bottom-[10%] right-[20%] w-[40%] h-[40%] bg-[#c5a35d]/3 blur-[120px] rounded-full" />
        </div>
    );
}
