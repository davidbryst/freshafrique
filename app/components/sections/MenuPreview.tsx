import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useState, useEffect, useRef } from "react";

const menuItems = [
  {
    category: "🥘 Les Braves Traditionnels",
    items: [
      {
        name: "Garba Prestige",
        desc: "Attiéké à l'huile rouge, thon frit au four, oignons violets marinés. Acidité légère, puissance aromatique, sensation en bouche croquante.",
        price: "3 500 CFA",
        image: "/images/menu/garba-prestige.jpg",
      },
      {
        name: "Placali Show",
        desc: "Manioc perlé en sauce graine. Queue de boeuf braisée, crabe poilu, légumes confits. Une symphonie de saveurs et de textures.",
        price: "5 000 CFA",
        image: "/images/menu/placali-show.jpg",
      },
      {
        name: "Foutou Banane du Terroir",
        desc: "Banane plantain pilée la minute, sauce claire voluptueuse ou sauce graine. Poisson fumé artisanal du Nord. Douceur & puissance.",
        price: "4 500 CFA",
        image: "/images/menu/foutou-banane.jpg",
      },
    ],
  },
  {
    category: "🔥 Plats Mijotés & Braisés",
    items: [
      {
        name: "Kedjenou Poulet",
        desc: "Poulet mijoté lentement en sauce épicée avec légumes du marché. Servi en canari traditionnel. Un classique intemporel de la cuisine ivoirienne.",
        price: "6 500 CFA",
        image: "/images/menu/kedjenou-poulet.jpg",
      },
      {
        name: "Poulet Braisé Charbon",
        desc: "24h de marinade secrète. Cuisson lente au charbon qui caramélise la peau. Alloco croustillante ou igname fondante. Pur plaisir.",
        price: "6 000 CFA",
        image: "/images/menu/poulet-braise.jpg",
      },
      {
        name: "Choukouya de Mouton Nord",
        desc: "Épices mystérieuses du Nord mijoté à l'étouffée puis grillé. Oignons confits au miel local, sauce kankankan incendiaire. Goût prononcé.",
        price: "7 000 CFA",
        image: "/images/menu/choukouya-mouton.jpg",
      },
      {
        name: "Poisson Braisé Premium",
        desc: "Carpe ou Machoiron sauvage, assaisonnement vert généreux, piment frais. Chair tendre, sauce légère qui respecte le poisson.",
        price: "8 000 CFA",
        image: "/images/menu/poisson-braise.jpg",
      },
    ],
  },
  {
    category: "🌶️ Grillades au Charbon",
    items: [
      {
        name: "Brochettes Mixtes Grill",
        desc: "Boeuf, poulet fermier, foie gras local. Marinade maison 48h. Charbon ardent. Texture parfaite, jus savoureux, attiéké chaud.",
        price: "5 500 CFA",
        image: "/images/menu/brochettes-mixtes.jpg",
      },
      {
        name: "Planche de Grillade",
        desc: "Sélection de viandes grillées au charbon ardent : boeuf, poulet fermier, mouton. Marinade maison, sauce kankankan, oignons confits. À partager.",
        price: "12 000 CFA",
        image: "/images/menu/planche-grillade.jpg",
      },
      {
        name: "Alloco",
        desc: "Banane plantain mûre frite à point, dorée, caramélisée en surface. Servie avec piment frais et oignons. Simple, généreux, irrésistible.",
        price: "1 500 CFA",
        image: "/images/menu/alloco.jpg",
      },
      {
        name: "Frite Maison",
        desc: "Pommes de terre fraîches taillées à la main, friture à l'huile végétale. Croustillantes dehors, fondantes dedans. Sel de mer, herbes fraîches.",
        price: "1 500 CFA",
        image: "/images/menu/frite-maison.jpg",
      },
    ],
  },
  {
    category: "🍯 Douceurs & Finales",
    items: [
      {
        name: "Degue Traditionnel",
        desc: "Yaourt brassé artisanal, grains de mil roastés, essence vanille Madagascar infusée, glaçons concassés. Fraîcheur succulente.",
        price: "2 000 CFA",
        image: "/images/menu/degue.jpg",
      },
      {
        name: "Gbofloto Beignets Chauds",
        desc: "Beignets coulants à l'intérieur, sucre glace saupoudré. Servis par 5, vapeur en sortie du wok. Addiction garantie.",
        price: "1 500 CFA",
        image: "/images/menu/gbofloto.jpg",
      },
      {
        name: "Salade Tropicale Fraîcheur",
        desc: "Ananas vanille, mangue Ataulfo, papaye liane, banane plantain grillée. Jus citron vert, miel local, menthe fraîche. Arc-en-ciel en assiette.",
        price: "2 500 CFA",
        image: "/images/menu/salade-fruits.jpg",
      },
    ],
  },
];

export default function MenuPreview() {
  const [hoveredItem, setHoveredItem] = useState<{
    name: string;
    image: string;
  } | null>(null);
  const [activeMobileItems, setActiveMobileItems] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Map<string, HTMLLIElement>>(new Map());

  // Mouse tracking for desktop
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 20, stiffness: 150 });
  const smoothY = useSpring(mouseY, { damping: 20, stiffness: 150 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // Mobile scroll tracking with Intersection Observer and stable selection
  useEffect(() => {
    if (window.innerWidth >= 1024) return;

    let rafId: number;
    const visibleItems = new Set<string>();

    const updateActiveItem = () => {
      if (visibleItems.size === 0) {
        setActiveMobileItems([]);
        return;
      }

      const centerY = window.innerHeight / 2;
      let closestItem = "";
      let minDistance = Infinity;

      visibleItems.forEach((name) => {
        const el = itemRefs.current.get(name);
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const itemCenterY = rect.top + rect.height / 2;
        const distance = Math.abs(centerY - itemCenterY);

        if (distance < minDistance) {
          minDistance = distance;
          closestItem = name;
        }
      });

      // Stability threshold: only show if reasonably close to center
      if (minDistance < 250) {
        setActiveMobileItems([closestItem]);
      } else {
        setActiveMobileItems([]);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const name = entry.target.getAttribute("data-item-name");
          if (!name) return;

          if (entry.isIntersecting) {
            visibleItems.add(name);
          } else {
            visibleItems.delete(name);
          }
        });

        // Use requestAnimationFrame to throttle updates and prevent layout thrashing
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(updateActiveItem);
      },
      {
        threshold: [0, 0.5, 1],
        rootMargin: "-10% 0px -10% 0px",
      },
    );

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActiveItem);
    };

    itemRefs.current.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="carte"
      className="py-24 md:py-32 bg-fresh-cream text-fresh-forest relative overflow-hidden"
      ref={containerRef}
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-24"
        >
          <span className="text-fresh-terra font-mono text-[10px] md:text-xs tracking-widest uppercase mb-4 block">
            La Carte
          </span>
          <h2 className="text-4xl md:text-7xl font-display font-medium text-fresh-forest">
            Authentique.{" "}
            <span className="italic font-serif text-fresh-olive">
              Généreux.
            </span>
          </h2>
          <p className="mt-4 md:mt-6 text-fresh-forest/60 font-body text-sm md:text-base max-w-2xl mx-auto">
            De la tradition à l'assiette. Chaque plat raconte l'histoire de nos
            terroirs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8 relative">
          {menuItems.map((section, idx) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-xl font-display text-fresh-terra border-b border-fresh-forest/10 pb-3">
                {section.category}
              </h3>
              <ul className="space-y-6">
                {section.items.map((item) => (
                  <li
                    key={item.name}
                    ref={(el) => {
                      if (el) itemRefs.current.set(item.name, el);
                    }}
                    data-item-name={item.name}
                    className="group cursor-pointer relative"
                    onMouseEnter={() => setHoveredItem(item)}
                    onMouseLeave={() => setHoveredItem(null)}
                    onFocus={() => setHoveredItem(item)}
                    onBlur={() => setHoveredItem(null)}
                  >
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="font-display text-lg group-hover:text-fresh-olive transition-colors">
                        {item.name}
                      </h4>
                      <span className="font-mono text-xs text-fresh-forest/60 group-hover:text-fresh-terra transition-colors ml-2">
                        {item.price}
                      </span>
                    </div>
                    <p className="font-body text-xs text-fresh-forest/70 leading-relaxed">
                      {item.desc}
                    </p>

                    {/* Mobile/Tablet Image Reveal */}
                    <AnimatePresence>
                      {activeMobileItems.includes(item.name) && (
                        <motion.div
                          initial={{ opacity: 0, height: 0, marginTop: 0 }}
                          animate={{
                            opacity: 1,
                            height: "auto",
                            marginTop: 12,
                          }}
                          exit={{ opacity: 0, height: 0, marginTop: 0 }}
                          className="lg:hidden overflow-hidden rounded-lg shadow-lg"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full aspect-video object-cover"
                            loading="lazy"
                            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Desktop Hover Image */}
        <AnimatePresence>
          {hoveredItem && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 2 }}
              exit={{ opacity: 0, scale: 0.8, rotate: -5 }}
              style={{
                position: "fixed",
                left: smoothX,
                top: smoothY,
                x: 20,
                y: -150,
                pointerEvents: "none",
                zIndex: 100,
              }}
              className="hidden lg:block w-64 h-80 rounded-2xl overflow-hidden shadow-2xl border-4 border-fresh-cream"
            >
              <img
                src={hoveredItem.image}
                alt={hoveredItem.name}
                className="w-full h-full object-cover"
                loading="lazy"
                onError={(e) => { (e.currentTarget.parentElement as HTMLElement).style.display = 'none'; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-24 text-center">
          <button className="text-fresh-forest border-b border-fresh-forest hover:border-fresh-terra hover:text-fresh-terra transition-all duration-300 font-mono text-xs uppercase tracking-widest pb-1 cursor-pointer">
            Voir tout le menu (PDF)
          </button>
        </div>
      </div>
    </section>
  );
}
