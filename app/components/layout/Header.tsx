import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import Magnetic from '../ui/Magnetic';
import { useState } from 'react';
import { useLenis } from 'lenis/react';
import { useReservation } from '../../context/ReservationContext';

const navItems = [
    { name: 'NOTRE ESPRIT', target: '#manifesto' },
    { name: 'LA CARTE', target: '#carte' },
    { name: 'LE CHEF', target: '#chef' },
    { name: 'NOS VALEURS', target: '#valeurs' },
    { name: 'BABI LIFESTYLE', target: '#babi' },
];

export default function Header() {
    const lenis = useLenis();
    const { openReservation } = useReservation();
    const { scrollY } = useScroll();

    const [hidden, setHidden] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() ?? 0;
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
        if (latest > 50) {
            setScrolled(true);
        } else {
            setScrolled(false);
        }
    });

    const handleScroll = (targetId: string, e: React.MouseEvent) => {
        e.preventDefault();
        setIsOpen(false);
        const element = document.querySelector(targetId);
        if (element && lenis) {
            lenis.scrollTo(element as HTMLElement, { duration: 1.5, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
        } else if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }

    return (
        <>
            <motion.header
                variants={{
                    visible: { y: 0 },
                    hidden: { y: "-100%" },
                }}
                animate={hidden && !isOpen ? "hidden" : "visible"}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center text-fresh-forest transition-all duration-500 ${scrolled || isOpen
                    ? "py-4 px-6 md:px-12 bg-fresh-cream/80 backdrop-blur-md shadow-sm border-b border-fresh-forest/5"
                    : "py-8 px-8 md:p-12 bg-transparent"
                    }`}
            >
                <div className="flex items-center gap-2">
                    <Magnetic strength={0.1}>
                        <a href="#hero" onClick={(e) => handleScroll('#hero', e)} className="font-display font-medium text-2xl tracking-tight cursor-pointer block relative group">
                            fresh<span className="font-light italic text-fresh-olive">afrique</span>
                        </a>
                    </Magnetic>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-12 font-body text-sm font-medium tracking-wide uppercase">
                    {navItems.map((item) => (
                        <a
                            key={item.name}
                            href={item.target}
                            onClick={(e) => handleScroll(item.target, e)}
                            className="hover:text-fresh-olive transition-all duration-500 cursor-pointer relative group text-fresh-forest py-2"
                        >
                            {item.name}
                            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-fresh-olive rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
                        </a>
                    ))}

                    <Magnetic strength={0.2}>
                        <button
                            onClick={openReservation}
                            className={`transition-all duration-500 font-medium tracking-wide text-xs uppercase shadow-lg hover:shadow-xl cursor-pointer
                                ${scrolled
                                    ? "bg-fresh-forest text-fresh-cream px-6 py-2 rounded-full hover:bg-fresh-olive shadow-fresh-forest/10 hover:shadow-fresh-olive/20"
                                    : "bg-fresh-forest text-fresh-cream px-8 py-3 rounded-full hover:bg-fresh-olive shadow-fresh-forest/10 hover:shadow-fresh-olive/20"
                                }
                            `}
                        >
                            Réserver
                        </button>
                    </Magnetic>
                </nav>

                {/* Mobile Toggle */}
                <div className="flex md:hidden items-center gap-4">
                    <button
                        onClick={openReservation}
                        className="bg-fresh-forest text-fresh-cream px-4 py-2 rounded-full text-[10px] uppercase font-mono tracking-widest"
                    >
                        Réserver
                    </button>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="w-10 h-10 flex flex-col items-center justify-center gap-1.5 focus:outline-none"
                    >
                        <motion.span
                            animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                            className="w-6 h-0.5 bg-fresh-forest block"
                        />
                        <motion.span
                            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                            className="w-6 h-0.5 bg-fresh-forest block"
                        />
                        <motion.span
                            animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                            className="w-6 h-0.5 bg-fresh-forest block"
                        />
                    </button>
                </div>
            </motion.header>

            {/* Mobile Menu Overlay */}
            <motion.div
                initial={{ opacity: 0, x: "100%" }}
                animate={isOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed inset-0 z-40 bg-fresh-cream flex flex-col pt-32 px-8 md:hidden"
            >
                <nav className="flex flex-col gap-8">
                    {navItems.map((item, idx) => (
                        <motion.a
                            key={item.name}
                            href={item.target}
                            initial={{ opacity: 0, x: 20 }}
                            animate={isOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                            transition={{ delay: 0.1 + idx * 0.1 }}
                            onClick={(e) => handleScroll(item.target, e)}
                            className="text-4xl font-display font-medium text-fresh-forest hover:text-fresh-terra transition-colors"
                        >
                            {item.name}
                        </motion.a>
                    ))}
                </nav>

                <div className="mt-auto mb-12 space-y-4">
                    <span className="block font-mono text-[10px] uppercase tracking-widest text-fresh-forest/40">Suivez-nous</span>
                    <div className="flex gap-6 text-sm font-mono uppercase tracking-[0.2em]">
                        <a href="#" rel="noopener noreferrer" className="hover:text-fresh-olive transition-colors">Instagram</a>
                        <a href="#" rel="noopener noreferrer" className="hover:text-fresh-olive transition-colors">TikTok</a>
                    </div>
                </div>
            </motion.div>
        </>
    );
}
