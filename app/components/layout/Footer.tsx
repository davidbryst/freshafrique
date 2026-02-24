import { motion } from 'framer-motion';
import Magnetic from '../ui/Magnetic';

export default function Footer() {
    return (
        <footer id="footer" className="bg-fresh-cream text-fresh-forest flex flex-col justify-between p-12 md:p-24 relative overflow-hidden">


            <div className="flex flex-col md:flex-row justify-between items-end text-xs font-mono tracking-widest uppercase gap-12 z-10 pointer-events-auto border-t border-fresh-forest/10 pt-12 w-full text-fresh-forest/60">
                <div className="space-y-2">
                    <span className="block text-fresh-forest">Siège</span>
                    Rue des Jardins<br />
                    Cocody Deux Plateaux, CI
                </div>
                <div className="flex flex-col md:flex-row gap-12 md:gap-24 text-right md:text-left">
                    <div className="flex flex-col gap-2">
                        <span className="block text-fresh-forest">Suivez-nous</span>
                        <a href="#" rel="noopener noreferrer" className="hover:text-fresh-olive transition-colors">Instagram</a>
                        <a href="#" rel="noopener noreferrer" className="hover:text-fresh-olive transition-colors">TikTok</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
