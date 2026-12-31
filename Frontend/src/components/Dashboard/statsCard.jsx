export default function StatsCard({
    title,
    value,
    icon: Icon,
    description
}) {
    return (
        <article className="bg-white border rounded-xl p-5 shadow-sm">
            {Icon && (
                <Icon className="text-indigo-600 mb-3" />
            )}

            <p className="text-gray-500">
                {title}
            </p>

            <strong className="text-3xl text-slate-900">
                {value}
            </strong>

            {description && (
                <p className="text-sm text-gray-500 mt-2">
                    {description}
                </p>
            )}
        </article>
    );
}