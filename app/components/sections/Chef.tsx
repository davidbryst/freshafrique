import { motion } from 'framer-motion';
import TextReveal from '../ui/TextReveal';

export default function Chef() {
    return (
        <section id="chef" className="py-12 md:py-24 bg-fresh-cream text-fresh-forest relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-24">
                    <div className="w-full relative group">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1.2 }}
                            viewport={{ once: true }}
                            className="aspect-[3/4] md:aspect-[4/5] overflow-hidden rounded-2xl relative"
                        >
                            <img
                                src="/images/chef.webp"
                                alt="Chef de Cuisine"
                                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 md:group-hover:scale-105"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 border-[10px] md:border-[20px] border-fresh-cream/10 m-4 md:m-6 pointer-events-none"></div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.5 }}
                            viewport={{ once: true }}
                            className="absolute -bottom-6 -right-4 md:-bottom-8 md:-right-8 bg-fresh-olive text-fresh-cream p-4 md:p-8 rounded-lg shadow-xl"
                        >
                            <span className="font-display text-2xl md:text-4xl italic">Sékou B.</span>
                            <span className="block font-mono text-[8px] md:text-[10px] uppercase tracking-widest mt-2 border-t border-fresh-cream/20 pt-2">Chef Exécutif & Visionnaire</span>
                        </motion.div>
                    </div>

                    <div className="w-full space-y-6 md:space-y-8 mt-8 md:mt-0">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <span className="text-fresh-terra font-mono text-[10px] md:text-xs tracking-widest uppercase mb-4 block">La Vision</span>
                            <TextReveal
                                lines={["La tradition est une", "innovation", "qui a réussi."]}
                                lineStyle={["text-fresh-forest", "italic font-serif text-fresh-olive", "text-fresh-forest"]}
                                className="text-3xl sm:text-4xl md:text-6xl font-display font-medium leading-tight"
                            />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            viewport={{ once: true }}
                            className="space-y-4 md:space-y-6 text-fresh-forest/70 font-body text-base md:text-lg leading-relaxed"
                        >
                            <p>
                                Né au cœur d'Abidjan, mon voyage culinaire a toujours été guidé par une question simple : comment rendre hommage à la richesse de nos produits tout en embrassant la modernité ?
                            </p>
                            <p>
                                Chez Fresh Afrique, nous ne nous contentons pas de servir des plats. Nous racontons l'histoire d'une Côte d'Ivoire vibrante, élégante et résolument tournée vers l'avenir.
                            </p>
                            <p className="font-serif italic text-xl md:text-2xl text-fresh-forest pt-2 md:pt-4">
                                "Chaque canari qui mijote est un secret que l'on partage."
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            viewport={{ once: true }}
                            className="pt-8"
                        >
                            <div className="flex items-center gap-4">
                                <div className="h-px w-12 bg-fresh-olive"></div>
                                <span className="font-mono text-xs uppercase tracking-[0.2em] text-fresh-olive">Découvrir le parcours</span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
