import { LoaderCircle } from "lucide-react";

const variants = {
    primary: `
        bg-linear-to-r from-indigo-600 to-violet-600
        text-white shadow-lg shadow-indigo-500/15
        hover:brightness-110
    `,

    secondary: `
        bg-slate-700 text-slate-100
        hover:bg-slate-600
    `,

    danger: `
        bg-red-600 text-white
        hover:bg-red-500
        shadow-lg shadow-red-500/10
    `,

    outline: `
        border border-white/15
        bg-transparent text-slate-300
        hover:bg-white/5 hover:border-indigo-500/40
    `,

    ghost: `
        bg-transparent text-slate-400
        hover:text-white hover:bg-white/5
    `
};

const sizes = {
    sm: "px-3 py-2 text-xs",
    md: "px-4 py-2.5 text-sm",
    lg: "px-6 py-3 text-base"
};

export default function Button({
    children,
    className = "",
    variant = "primary",
    size = "md",
    loading = false,
    disabled = false,
    type = "button",
    ...props
}) {
    return (
        <button
            {...props}
            type={type}
            disabled={disabled || loading}
            aria-busy={loading}
            className={`
                inline-flex items-center justify-center
                gap-2 rounded-xl font-medium
                transition-all duration-200
                active:scale-[0.98]
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-indigo-400
                focus-visible:ring-offset-2
                focus-visible:ring-offset-[#0B1120]
                disabled:opacity-50
                disabled:cursor-not-allowed
                disabled:active:scale-100
                ${variants[variant] || variants.primary}
                ${sizes[size] || sizes.md}
                ${className}
            `}
        >
            {loading && (
                <LoaderCircle
                    size={17}
                    className="animate-spin shrink-0"
                />
            )}

            {children}
        </button>
    );
}