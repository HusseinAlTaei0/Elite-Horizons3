import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import FeaturedProperties from '../components/FeaturedProperties';
import WhyChooseUs from '../components/WhyChooseUs';
import Footer from '../components/Footer';

export default function Home() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col bg-transparent overflow-hidden"
        >
            <Hero />

            {/* Calm Luxury Sectioning - Absolute Spacing Discipline */}
            <div className="flex flex-col space-y-48 md:space-y-64 pb-0">
                <FeaturedProperties />
                <WhyChooseUs />
                <Footer />
            </div>
        </motion.div>
    );
}
