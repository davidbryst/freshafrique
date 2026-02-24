import { motion } from 'framer-motion';
import Magnetic from '../ui/Magnetic';
import TextReveal from '../ui/TextReveal';

export default function Acroche() {
    return (
        <section id="acroche" className="bg-fresh-cream text-fresh-forest flex flex-col justify-between py-24 md:py-48 relative overflow-hidden px-4">
            <div className="flex-grow flex items-center justify-center relative z-10 w-full text-center">
                <div className="space-y-6 md:space-y-8">
                    <span className="block font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] text-fresh-olive">ON MANGE HEIN</span>
                    <Magnetic strength={0.3}>
                        <TextReveal
                            containerStyle=' mb-2 sm:mb-4 '
                            lined={true}
                            lines={["Vous", "Aussi"]}
                            lineStyle={["text-fresh-forest", "text-fresh-terra italic font-serif "]}
                            className="text-center text-[12vw] md:text-[9vw] leading-[0.85] font-display font-[700] sm:font-bold tracking-tighter text-fresh-forest"
                            staggerDelay={0.15}
                        />
                        <div className="text-[15vw] sm:text-[12vw] md:text-[10vw] font-display font-light leading-none hover:text-fresh-terra transition-colors duration-700 cursor-pointer text-center mix-blend-multiply tracking-tight italic">
                            <TextReveal
                                containerStyle=' mb-2 sm:mb-4 '
                                lined={true}
                                lines={["Venez"]}
                                lineStyle={["text-fresh-forest", "text-fresh-terra italic font-serif text-fresh-olive", "text-fresh-forest"]}
                                className="text-center text-[12vw] md:text-[9vw] leading-[0.85] font-display font-[700] sm:font-bold tracking-tighter text-fresh-forest"
                                staggerDelay={0.15}
                            />
                            <TextReveal
                                containerStyle=' mb-2 sm:mb-4 '
                                lined={true}
                                lines={["Goûter", "Abidjan"]}
                                lineStyle={["text-fresh-terra italic font-serif text-fresh-olive", "text-fresh-forest"]}
                                className="text-center text-[12vw] md:text-[9vw] leading-[0.85] font-display font-[700] sm:font-bold tracking-tighter text-fresh-forest"
                                staggerDelay={0.15}
                            />
                        </div>
                    </Magnetic>
                </div>
            </div>
        </section>
    );
}
