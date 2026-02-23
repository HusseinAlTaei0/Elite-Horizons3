import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import FeaturedProperties from '../components/FeaturedProperties';
import WhyChooseUs from '../components/WhyChooseUs';
import Footer from '../components/Footer';
import BackgroundPaths from '../components/BackgroundPaths';
import LuxuryDivider from '../components/LuxuryDivider';
import EliteLifestyle from '../components/EliteLifestyle';

export default function Home() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col bg-transparent overflow-hidden min-h-screen relative"
        >
            <BackgroundPaths />
            <Hero />

            {/* التعديل هنا: قللت المسافات space-y-12 و py-12 حتى تروح الفراغات البيضاء */}
            <div className="relative z-10 flex flex-col space-y-12 md:space-y-16 py-12 flex-grow">
                <FeaturedProperties />
                <LuxuryDivider />
                <WhyChooseUs />
                <EliteLifestyle />
            </div>

            <div className="relative z-10">
                <Footer />
            </div>

        </motion.div>
    );
}