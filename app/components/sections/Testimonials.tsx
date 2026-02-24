import { motion } from 'framer-motion';
import TextReveal from '../ui/TextReveal';

const testimonials = [
    {
        quote: "Une expérience sensorielle unique. Le Garba Prestige redéfinit totalement ce que l'on attend de la street food ivoirienne.",
        author: "Sarah M.",
        role: "Critique Gastronomique"
    },
    {
        quote: "Enfin un lieu qui allie authenticité et design. C'est le nouveau rendez-vous incontournable des Plateaux.",
        author: "Jean-Philippe K.",
        role: "Entrepreneur"
    },
    {
        quote: "Le Placali Show est une merveille. La sauce est onctueuse, la viande fondante... on retrouve le goût de la maison.",
        author: "Awa T.",
        role: "Passionnée de saveurs"
    }
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-24 md:py-32 bg-fresh-cream text-fresh-forest relative overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 md:mb-24"
                >
                    <span className="text-fresh-terra font-mono text-[10px] md:text-xs tracking-widest uppercase mb-4 block">Témoignages</span>
                    <TextReveal
                        lined={true}
                        lines={["Ils ont goûté", "Abidjan."]}
                        lineStyle={["text-fresh-forest", "italic font-serif text-fresh-olive"]}
                        className="text-4xl md:text-7xl font-display font-medium"
                    />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-4 lg:gap-12">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={t.author}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: i * 0.2 }}
                            viewport={{ once: true }}
                            className="bg-white/50 backdrop-blur-sm p-8 md:p-12 rounded-2xl border border-fresh-forest/5 flex flex-col justify-between hover:shadow-xl transition-all duration-500 group"
                        >
                            <div className="space-y-4 md:space-y-6">
                                <div className="text-fresh-terra opacity-20 group-hover:opacity-100 transition-opacity duration-500">
                                    <svg width="40" height="30" viewBox="0 0 40 30" fill="currentColor">
                                        <path d="M0 30V15C0 6.71573 6.71573 0 15 0V7.5C10.8579 7.5 7.5 10.8579 7.5 15H15V30H0ZM25 30V15C25 6.71573 31.7157 0 40 0V7.5C35.8579 7.5 32.5 10.8579 32.5 15H40V30H25Z" />
                                    </svg>
                                </div>
                                <p className="text-lg md:text-xl font-body text-fresh-forest/80 italic leading-relaxed">
                                    "{t.quote}"
                                </p>
                            </div>
                            <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-fresh-forest/10">
                                <span className="block font-display text-lg text-fresh-forest">{t.author}</span>
                                <span className="block font-mono text-[10px] uppercase tracking-widest text-fresh-olive mt-1">{t.role}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Background elements */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-fresh-olive/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-fresh-terra/5 rounded-full blur-[120px] pointer-events-none" />
        </section>
    );
}
