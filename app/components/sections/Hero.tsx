import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

export default function Hero() {
    const containerRef = useRef(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 640);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });

    // Accélérer les mouvements sur mobile
    const y = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 500 : 300]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, isMobile ? 1.3 : 1.1]);

    return (
        <section id="hero" ref={containerRef} className="h-screen w-full shadow-black/10 flex flex-col items-center justify-center relative overflow-hidden bg-fresh-cream text-fresh-forest">
            {/* Dynamic Gradient Background */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(224,90,57,0.08),transparent_60%)] pointer-events-none"></div>

            <motion.div
                style={{ y }}
                className="z-10 text-center space-y-0 relative px-4 mb-24 sm:mb-0"
            >
                <div className="overflow-hidden">
                    <motion.h1
                        initial={{ y: "110%" }}
                        animate={{ y: 0 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[22vw] sm:text-8xl md:text-[13vw] font-display font-bold leading-[0.8] tracking-tight text-fresh-forest"
                    >
                        Saveurs
                    </motion.h1>
                </div>
                <div className="overflow-hidden relative flex items-center justify-center gap-4">
                    <motion.h1
                        initial={{ y: "110%" }}
                        animate={{ y: 0 }}
                        transition={{ duration: 1.2, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[29vw] sm:text-8xl md:text-[13vw] font-display font-medium leading-[0.8] tracking-tight text-fresh-terra italic pr-4"
                    >
                        Babi
                    </motion.h1>
                    {/* Decorative star/sparkle */}
                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1, rotate: 180 }}
                        transition={{ delay: 1, duration: 1 }}
                        className="text-fresh-terra text-[20vw] sm:text-8xl md:text-[13vw] font-display font-medium"
                    >
                        ✦
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 1 }}
                    className="flex flex-col md:flex-row items-center gap-3 md:gap-6 justify-center mt-6 md:mt-8 font-mono font-bold text-[10px] md:text-xs uppercase tracking-widest text-fresh-forest/70"
                >
                    <span className='bg-fresh-cream px-2'>Abidjan Est. 2026</span>
                    <span className="w-1 h-1 bg-fresh-terra rounded-full hidden md:block"></span>
                    <span className='bg-fresh-cream px-2'>Cuisine Urbaine</span>
                </motion.div>
            </motion.div>

            <motion.div
                style={{ scale }}
                initial={{ clipPath: "polygon(20% 0, 80% 0, 80% 100%, 20% 100%)", opacity: 0, y: 100 }}
                animate={{ clipPath: "polygon(0% 0, 100% 0, 100% 100%, 0% 100%)", opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
                className="absolute bottom-0 w-[90%] sm:w-[90%] lg:w-full h-[66vh] sm:h-[66vh] flex justify-center sm:translate-y-[8%] pointer-events-none rounded-t-[3rem] "
            >
                {/* Fixed Image using reliable Unsplash ID */}
                <img
                    src="/images/hero5.png"
                    alt="Plat Gastronomique"
                    className="h-full w-full md:w-[60%] object-cover drop-shadow-2xl brightness-90 contrast-110 saturate-110 rounded-t-[3rem]"
                    loading="eager"
                    fetchPriority="high"
                />
            </motion.div>
        </section>
    );
};
