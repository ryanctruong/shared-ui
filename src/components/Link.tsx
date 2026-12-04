import type { ReactNode } from "react";

import { twMerge } from 'tailwind-merge';
import { ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

export type LinkProps = Omit<HTMLMotionProps<"a">, "children"> & {
    children?: ReactNode;
    variant?: "primary" | "secondary";
    iconColor?: "primary" | "secondary"
};

const variants = {
    primary: "decoration-foam-green hover:decoration-red",
    secondary: "decoration-red hover:decoration-foam-green",
}

const iconColors = {
    primary: "text-red",
    secondary: "text-foam-green",
}

export function Link({
    variant = "primary",
    iconColor = "primary",
    className,
    children,
    ...props
}: LinkProps) {
    const reduceMotion = useReducedMotion()
    return (
        <motion.a target="_blank" rel="noopener noreferrer" initial="rest" whileHover="active" whileFocus="active"
            className={twMerge(
                "mt-4 inline-flex min-h-11 max-w-full items-center gap-2 rounded-sm py-2 text-sm font-semibold text-stone-900 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#92291d]",
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
            <motion.span className={`inline-flex shrink-0 ${iconColors[iconColor]}`}
                variants={{ rest: { x: 0, y: 0 }, active: { x: reduceMotion ? 0 : 2, y: reduceMotion ? 0 : -2 } }}
                transition={{ duration: reduceMotion ? 0 : 0.16, ease: 'easeOut' }}>
                <ArrowUpRight size={16} />
            </motion.span>
        </motion.a>
    );
};

