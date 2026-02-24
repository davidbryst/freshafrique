import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import TextReveal from '../ui/TextReveal';

export default function Signature() {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start end", "end start"]
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const rotate = useTransform(scrollYProgress, [0, 1], [-5, 5]);

    return (
        <section id="signature" ref={targetRef} className=" min-h-screen bg-fresh-cream text-fresh-forest flex items-center justify-center relative overflow-hidden py-24 md:py-32 select-none">

            {/* Background Texture */}
            <div className="absolute top-0 right-0 w-full md:w-1/2 h-full bg-fresh-sage/5 md:-skew-x-12 z-0 pointer-events-none"></div>

            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-12 items-center relative z-10">

                {/* Visual */}
                <div className="md:col-span-7 relative h-[40vh] sm:h-[50vh] md:h-[80vh] flex items-center justify-center order-2 md:order-1 perspective-1000">
                    <motion.div
                        style={{ y: y1, rotate }}
                        className="w-full h-full relative flex items-center justify-center"
                    >
                        <div className="relative group p-4 md:p-8">
                            {/* Main Image - African grilled food */}
                            <img
                                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=999&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                className="w-[90%] md:w-[80%] mx-auto shadow-2xl shadow-fresh-forest/20 rounded-xl filter contrast-125 md:hover:scale-105 transition-transform duration-700 ease-out"
                                alt="Plat Braisé Signature"
                            />

                            {/* Floating Card 1 */}
                            <motion.div
                                className="absolute -top-2 right-0 md:right-10 bg-fresh-cream border border-fresh-forest/5 p-3 md:p-4 shadow-lg max-w-[120px] md:max-w-[150px] z-20"
                                whileHover={{ y: -5, rotate: 2 }}
                            >
                                <span className="block text-fresh-terra text-[10px] font-bold uppercase tracking-widest mb-1">Secret</span>
                                <span className="text-xs md:text-sm font-display leading-tight">Sauce Kankankan Épicée</span>
                            </motion.div>

                            {/* Floating Card 2 */}
                            <motion.div
                                className="absolute -bottom-4 left-0 md:left-10 bg-fresh-forest text-fresh-cream p-3 md:p-4 shadow-xl max-w-[140px] md:max-w-[180px] z-20"
                                whileHover={{ y: 5, rotate: -2 }}
                            >
                                <span className="block text-fresh-gold text-[10px] font-bold uppercase tracking-widest mb-1">Origine</span>
                                <span className="text-xs md:text-sm font-display leading-tight">Boeuf du Nord mariné 24h</span>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>

                {/* Content */}
                <div className="md:col-span-5 space-y-8 md:space-y-10 relative order-1 md:order-2">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        viewport={{ once: true }}
                    >
                        <span className="inline-block border border-fresh-forest/20 rounded-full px-4 py-1 text-fresh-terra font-mono text-[10px] md:text-xs tracking-widest mb-6 uppercase">
                            L'INCONTOURNABLE
                        </span>
                        <TextReveal
                            lines={["Burger", "Braisé."]}
                            lineStyle={["text-fresh-forest", "text-fresh-terra italic font-light"]}
                            className="text-5xl sm:text-6xl md:text-8xl font-display font-medium leading-[0.9] mb-4"
                        />
                        <div className="space-y-6 text-base md:text-lg font-body font-light text-fresh-forest/80 leading-relaxed border-l-2 border-fresh-terra/30 pl-4 md:pl-6 mt-8">
                            <p>
                                Une fusion audacieuse. La tendresse d'un steak haché façon <span className="text-fresh-forest font-medium">choukouya</span>, saisi sur la braise ardente.
                            </p>
                            <p>
                                Servi avec des oignons confits au miel de Korhogo et notre mayonnaise pimentée signature.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="grid grid-cols-2 gap-4"
                    >
                        {["Cuit au charbon", "Pain Artisanal", "Légumes du marché", "Amour du pays"].map((tag, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm font-mono uppercase tracking-wide opacity-70">
                                <span className="w-1.5 h-1.5 bg-fresh-gold rounded-full"></span>
                                {tag}
                            </div>
                        ))}
                    </motion.div>
                </div>

            </div>
        </section>
    )
}
