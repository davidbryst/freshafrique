import { motion } from 'framer-motion';
import TextReveal from '../ui/TextReveal';

const values = [
    {
        title: "Le Terroir",
        description: "Nous sourçons nos produits directement auprès des coopératives locales pour garantir fraîcheur et authenticité.",
        tag: "01"
    },
    {
        title: "L'Héritage",
        description: "Chaque recette est un hommage aux gestes ancestraux de nos mères, transmis avec respect.",
        tag: "02"
    },
    {
        title: "L'Excellence",
        description: "Une exigence de qualité sans compromis, de la sélection des épices au dressage final.",
        tag: "03"
    }
];

export default function Values() {
    return (
        <section id="valeurs" className="py-24 md:py-32 bg-fresh-forest text-fresh-cream overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-fresh-terra font-mono text-[10px] md:text-xs tracking-widest uppercase mb-4 block">Nos Fondations</span>
                        <TextReveal
                            lines={["Plus qu'une", "cuisine,", "un engagement."]}
                            lineStyle={["text-fresh-cream", "text-fresh-terra italic font-serif", "text-fresh-cream"]}
                            className="text-4xl sm:text-5xl md:text-7xl font-display font-medium mb-0"
                        />
                        <p className="text-fresh-sage/80 font-body text-base md:text-lg leading-relaxed max-w-xl">
                            Chez Fresh Afrique, nous croyons que la gastronomie est le pont le plus court entre les cultures.
                            Notre mission est de sublimer le patrimoine culinaire ivoirien pour le porter au rang d'excellence internationale.
                        </p>
                    </motion.div>

                    <div className="space-y-12">
                        {values.map((value, i) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: i * 0.2 }}
                                viewport={{ once: true }}
                                className="group"
                            >
                                <div className="flex gap-8 items-start">
                                    <span className="font-mono text-fresh-terra text-sm py-1 border-b border-fresh-terra/30">
                                        {value.tag}
                                    </span>
                                    <div className="space-y-4">
                                        <h3 className="text-2xl font-display group-hover:text-fresh-terra transition-colors duration-500">
                                            {value.title}
                                        </h3>
                                        <p className="text-fresh-sage/60 font-body leading-relaxed">
                                            {value.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
