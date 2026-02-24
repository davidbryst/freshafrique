import { useRef, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';

// Minimalist interaction - subtle scaling/opacity instead of massive drift
interface MagneticProps {
    children: ReactNode;
    strength?: number;
}

export default function Magnetic({ children, strength = 0.2 }: MagneticProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouse = (e: React.MouseEvent) => {
        if (!ref.current) return;
        const { clientX, clientY } = e;
        const { height, width, left, top } = ref.current.getBoundingClientRect();
        const middleX = clientX - (left + width / 2);
        const middleY = clientY - (top + height / 2);

        setPosition({ x: middleX * strength, y: middleY * strength });
    }

    const reset = () => {
        setPosition({ x: 0, y: 0 });
    }

    return (
        <motion.div
            style={{ position: "relative", display: "inline-block" }}
            ref={ref}
            onMouseMove={handleMouse}
            onMouseLeave={reset}
            animate={{ x: position.x, y: position.y }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
        >
            {children}
        </motion.div>
    );
}
