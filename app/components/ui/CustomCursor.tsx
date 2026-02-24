import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function CustomCursor() {
    const cursorX = useSpring(0, { stiffness: 800, damping: 40 });
    const cursorY = useSpring(0, { stiffness: 800, damping: 40 });
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;

            // Comprehensive interactive element detection
            const isInteractive =
                target.tagName === 'A' ||
                target.tagName === 'BUTTON' ||
                target.tagName === 'INPUT' ||
                target.tagName === 'TEXTAREA' ||
                target.tagName === 'SELECT' ||
                target.hasAttribute('onclick') ||
                target.getAttribute('role') === 'button' ||
                target.classList.contains('cursor-pointer') ||
                window.getComputedStyle(target).cursor === 'pointer' ||
                !!target.closest('a') ||
                !!target.closest('button');

            setIsHovering(isInteractive);
        }

        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, [cursorX, cursorY]);

    return (
        <motion.div
            className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
            style={{
                x: cursorX,
                y: cursorY,
                translateX: "-50%",
                translateY: "-50%",
            }}
            animate={{
                width: isHovering ? 48 : 12,
                height: isHovering ? 48 : 12,
                opacity: 0.8,
            }}
            transition={{ duration: 0.2, ease: "easeOut" }}
        >
            <div className={`w-full h-full rounded-full border-2 ${isHovering ? 'border-fresh-terra bg-fresh-terra/10' : 'border-fresh-forest bg-fresh-forest/20'} transition-colors duration-200`} />
        </motion.div>
    );
}
