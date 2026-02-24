import { motion } from 'framer-motion';

interface TextRevealProps {
    lines: string[];
    lineStyle: string[];
    containerStyle?: string;
    lined?: boolean;
    className?: string;
    delay?: number;
    staggerDelay?: number;
}

export default function TextReveal({
    lines,
    lineStyle,
    containerStyle = "",
    lined = false,
    className = "",
    delay = 0,
    staggerDelay = 0.1
}: TextRevealProps) {
    return (
        <div className={lined ? "space-y-0 flex flex-wrap justify-center gap-3 sm:gap-4 " + containerStyle : "space-y-0 " + containerStyle}>
            {lines.map((line, i) => (
                <div key={i} className=" relative">
                    <motion.h2
                        initial={{ y: "100%", rotate: 2 }}
                        whileInView={{ y: 0, rotate: 0 }}
                        transition={{
                            duration: 1,
                            delay: delay + (i * staggerDelay),
                            ease: [0.22, 1, 0.36, 1]
                        }}
                        viewport={{ once: true }}
                        className={lineStyle.length != 0 ? className + " " + lineStyle[i] : className}
                    >
                        {line}
                    </motion.h2>
                </div>
            ))}
        </div>
    );
}
