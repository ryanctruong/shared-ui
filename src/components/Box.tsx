import type { ComponentProps } from "react";
import type { LucideIcon } from "lucide-react";
import { twMerge } from "tailwind-merge";

export type BoxProps = ComponentProps<"div"> & {
    label: string;
    lucideIcon: LucideIcon;
    iconColor?: string;
    iconSize?: "small" | "medium" | "large";
    iconClassName?: string;
};

const iconSizes = {
    small: "w-4 h-4",
    medium: "w-6 h-6",
    large: "w-8 h-8"
};

export function Box({
    label,
    lucideIcon: Icon,
    iconColor = "black",
    iconSize = "small",
    iconClassName,
    className,
    children,
    ...props
}: BoxProps) {
    return (
        <div
            className={twMerge(
                "flex flex-col gap-2 rounded-xl border border-gray-300 bg-white p-4 shadow-[0_0_16px_4px_rgba(0,0,0,0.1)]",
                className
            )}
            {...props}
        >
            <div className="flex min-w-0 items-center gap-4">
                <Icon
                    aria-hidden="true"
                    className={twMerge("shrink-0", iconSizes[iconSize], iconClassName)}
                    color={iconColor}
                />
                <span className="min-w-0 wrap-break-word text-lg font-semibold">{label}</span>
            </div>
            {children}
        </div>
    );
}