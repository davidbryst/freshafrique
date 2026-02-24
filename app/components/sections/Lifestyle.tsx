import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

// Curated Ivorian/African cuisine and lifestyle imagery
const images = [
    { src: '/images/alloco.png', label: 'Alloco.' }, // Authentic plantains with sauce
    { src: 'https://images.unsplash.com/photo-1643594462181-7667928d072e?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', label: 'Poulet Braisé.' }, // Charred grilled chicken
    { src: '/images/foutou.png', label: 'Foutou.' }, // Smooth pounded yam ball
    { src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop', label: 'Grillades.' }, // Hands/Community
];

export default function Lifestyle() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, -50]);

    return (
        <section id="babi" ref={containerRef} className="py-24 md:py-32 bg-fresh-forest text-fresh-cream relative overflow-hidden">

            {/* Marquee Background */}
            <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 opacity-[0.03] select-none pointer-events-none overflow-hidden whitespace-nowrap">
                <h2 className="text-[30vh] md:text-[20vw] font-display font-bold leading-none">
                    ABIDJAN — COCODY — PLATEAU — YOPOUGON —
                </h2>
            </div>

            <div className="container mx-auto px-6 mb-16 md:mb-24 relative z-10 flex flex-col md:flex-row items-end justify-between gap-8">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                    className="md:max-w-2xl"
                >
                    <h2 className="text-4xl md:text-7xl font-display font-medium text-fresh-cream mb-6">
                        L'Âme de <span className="text-fresh-terra italic font-serif">Babi.</span>
                    </h2>
                    <p className="text-fresh-sage/80 font-body text-base md:text-xl leading-relaxed">
                        De la rue à l'assiette. Une célébration de nos racines, sublimée par une touche contemporaine.
                        Ici, on ne mange pas juste, on vit l'instant.
                    </p>
                </motion.div>

                <div className="hidden md:block">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="w-24 h-24 border border-fresh-sage/30 rounded-full flex items-center justify-center text-[10px] uppercase font-mono tracking-widest text-center"
                    >
                        EST 2026 •<br />FRESH •
                    </motion.div>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 px-4 md:px-12 h-auto">
                {images.map((item, i) => (
                    <motion.div
                        key={i}
                        style={{ y: i % 2 === 0 ? y1 : y2 }}
                        className={`relative group ${i === 1 ? 'mt-12' : ''} ${i === 2 ? '-mt-12' : ''}`}
                    >
                        <div className="overflow-hidden rounded-lg aspect-3/4 relative">
                            <div className="absolute inset-0 bg-fresh-terra/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-multiply"></div>
                            <motion.img
                                initial={{ scale: 1.2 }}
                                whileInView={{ scale: 1 }}
                                transition={{ duration: 1.5 }}
                                src={item.src}
                                alt={item.label}
                                className="w-full h-full object-cover grayscale-0 group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                                loading="lazy"
                            />
                            <div className="absolute bottom-4 left-4 z-20 overflow-hidden">
                                <span className="block translate-y-full group-hover:translate-y-0 transition-transform duration-500 font-display text-2xl text-white drop-shadow-lg">
                                    {item.label}
                                </span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
