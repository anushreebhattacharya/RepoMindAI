import { Link } from "react-router-dom";

export default function Home() {
    const features = [
        {
            title: "Repository Indexing",
            description:
                "Upload your codebase and automatically generate searchable embeddings."
        },
        {
            title: "AI Code Assistant",
            description:
                "Ask questions about your codebase using natural language."
        },
        {
            title: "Source References",
            description:
                "Get answers grounded in relevant source files and line numbers."
        }
    ];

    return (
        <div className="space-y-16">
            <section className="py-24 text-center space-y-6">
                <p className="text-indigo-600 font-semibold">
                    AI-Powered Codebase Assistant
                </p>

                <h1 className="text-5xl font-bold text-slate-900">
                    Understand your codebase with AI
                </h1>

                <p className="text-gray-600 max-w-2xl mx-auto">
                    Upload repositories, explore source code,
                    and ask intelligent questions using
                    Retrieval-Augmented Generation.
                </p>

                <Link
                    to="/dashboard"
                    className="inline-block bg-indigo-600 text-white rounded-lg px-6 py-3"
                >
                    Get Started
                </Link>
            </section>

            <section className="grid gap-6 md:grid-cols-3">
                {features.map((feature) => (
                    <article
                        key={feature.title}
                        className="border rounded-xl bg-white p-6"
                    >
                        <h2 className="font-bold text-xl mb-3">
                            {feature.title}
                        </h2>

                        <p className="text-gray-600">
                            {feature.description}
                        </p>
                    </article>
                ))}
            </section>
        </div>
    );
}