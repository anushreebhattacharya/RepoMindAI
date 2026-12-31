
export default function StatsCard({
    title,
    value,
    icon: Icon,
    description,
    color = "indigo"
}) {
    const themes = {
        indigo: {
            icon: "text-indigo-400",
            background: "bg-indigo-500/10",
            border: "border-indigo-500/20",
            glow: "bg-indigo-500/10",
            hover: "hover:border-indigo-500/40"
        },

        violet: {
            icon: "text-violet-400",
            background: "bg-violet-500/10",
            border: "border-violet-500/20",
            glow: "bg-violet-500/10",
            hover: "hover:border-violet-500/40"
        },

        cyan: {
            icon: "text-cyan-400",
            background: "bg-cyan-500/10",
            border: "border-cyan-500/20",
            glow: "bg-cyan-500/10",
            hover: "hover:border-cyan-500/40"
        }
    };

    const theme = themes[color] || themes.indigo;

    return (
        <article
            className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#172033]/80 p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 ${theme.hover}`}
        >

            {/* Background Glow */}
            <div
                className={`pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full blur-2xl ${theme.glow}`}
            />

            <div className="relative space-y-4">

                {/* Icon */}
                {Icon && (
                    <div
                        className={`inline-flex rounded-xl border p-3 ${theme.background} ${theme.border}`}
                    >
                        <Icon
                            size={24}
                            className={theme.icon}
                        />
                    </div>
                )}

                {/* Title and Value */}
                <div className="space-y-2">

                    <p className="text-sm font-medium text-slate-400">
                        {title}
                    </p>

                    <strong className="block text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl">
                        {value}
                    </strong>

                </div>

                {/* Description */}
                {description && (
                    <p className="text-xs leading-relaxed text-slate-400">
                        {description}
                    </p>
                )}

            </div>

        </article>
    );
}
