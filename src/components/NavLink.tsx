import type { LucideIcon } from "lucide-react";
import { twMerge } from "tailwind-merge";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

export type NavLinkProps = Omit<HTMLMotionProps<"a">, "children"> & {
    active?: boolean;
    iconColor?: "primary" | "secondary";
    label: string;
    lucideIcon: LucideIcon;
    variant?: "primary" | "secondary";
};

const variants = {
    primary: "hover:bg-foam-green/20",
    secondary: "hover:bg-red/20",
};

const activeVariants = {
    primary: "bg-foam-green/25",
    secondary: "bg-red/25",
};

export function NavLink({
    active = false,
    variant = "primary",
    className,
    lucideIcon: Icon,
    label,
    ...props
}: NavLinkProps) {
    const reduceMotion = useReducedMotion();

    return (
        <motion.a
            className={twMerge(
                "relative isolate inline-flex min-h-11 max-w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#92291d] cursor-pointer",
                variants[variant],
                className
            )}
            aria-current={active ? "page" : undefined}
            {...props}
        >
            {active && (
                <motion.span
                    aria-hidden="true"
                    layoutId={reduceMotion ? undefined : "active-navigation-indicator"}
                    transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 38,
                        duration: reduceMotion ? 0 : undefined,
                    }}
                    className={`pointer-events-none absolute inset-0 -z-10 rounded-lg ${activeVariants[variant]}`}
                />
            )}
            <Icon size={18} aria-hidden="true" />
            <span className="min-w-0 wrap-break-word">{label}</span>
        </motion.a>
    );
}
