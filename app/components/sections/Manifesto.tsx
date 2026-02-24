import { motion } from 'framer-motion';
import TextReveal from '../ui/TextReveal';

export default function Manifesto() {
    return (
        <section id="manifesto" className="pt-24 md:pt-40 bg-fresh-cream relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
                <div className="absolute top-10 left-10 w-64 h-64 bg-fresh-terra rounded-full blur-[100px]"></div>
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-fresh-olive rounded-full blur-[100px]"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5 }}
                    viewport={{ once: true }}
                    className="max-w-5xl mx-auto"
                >
                    <TextReveal
                        lines={["L'EXCELLENCE", "IVOIRIENNE", "SANS", "COMPROMIS."]}
                        lineStyle={["text-fresh-forest", "text-fresh-terra italic font-serif text-fresh-olive", "text-fresh-forest", "text-fresh-terra italic font-serif text-fresh-olive"]}
                        className="text-center text-[12vw] md:text-[9vw] leading-[0.85] font-display font-[700] sm:font-bold tracking-tighter text-fresh-forest"
                        staggerDelay={0.15}
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 1 }}
                    className="mt-12 md:mt-16 max-w-3xl mx-auto"
                >
                    <p className="text-lg md:text-3xl lg:text-nowrap font-light text-fresh-forest/70 leading-relaxed font-body">
                        "Parce que la <i className="font-serif text-fresh-forest">street food</i> mérite ses lettres de noblesse."
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
