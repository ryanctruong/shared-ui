import type { ComponentProps } from "react";
import { twMerge } from 'tailwind-merge';

export type ButtonProps = ComponentProps<"button"> & {
    variant?: "primary" | "secondary";
    size?: "small" | "medium" | "large";
};

const variants = {
    primary: "bg-foam-green hover:bg-forest-green",
    secondary: "bg-red hover:bg-dark-red"
}

const sizes = {
    small: "min-h-11 px-3 py-2 text-xs",
    medium: "min-h-11 px-4 py-2 text-sm",
    large: "min-h-12 px-6 py-3 text-base",
};

export function Button({
    type = "button",
    variant = "primary",
    size = "medium",
    className,
    children,
    ...props
}: ButtonProps) {
    return (
        <button
            type={type}
            className={twMerge(
                "inline-flex max-w-full items-center justify-center gap-2 text-white font-bold w-fit rounded-xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#92291d] disabled:cursor-wait disabled:opacity-70",
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
};
