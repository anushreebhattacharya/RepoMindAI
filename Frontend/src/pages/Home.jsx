import { Link } from "react-router-dom";
import {
    BrainCircuit,
    ArrowRight,
    Database,
    MessageSquare,
    FileCode2,
    Sparkles,
    FolderArchive,
    Code2,
    Layers,
    Zap,
    CheckCircle2
} from "lucide-react";

export default function Home() {
    const features = [
        {
            icon: Database,
            title: "Repository Indexing",
            description:
                "Upload your codebase and automatically generate searchable embeddings for intelligent code retrieval.",
            color: "text-indigo-400",
            background: "bg-indigo-500/10"
        },
        {
            icon: MessageSquare,
            title: "AI Code Assistant",
            description:
                "Ask questions about your codebase using natural language and receive context-aware answers.",
            color: "text-violet-400",
            background: "bg-violet-500/10"
        },
        {
            icon: FileCode2,
            title: "Source References",
            description:
                "Get answers grounded in relevant source files and line numbers for better understanding.",
            color: "text-cyan-400",
            background: "bg-cyan-500/10"
        }
    ];

    const steps = [
        {
            number: "01",
            icon: FolderArchive,
            title: "Upload Repository",
            description: "Upload your repository as a ZIP file."
        },
        {
            number: "02",
            icon: Layers,
            title: "Index Your Code",
            description: "Generate embeddings from your source code."
        },
        {
            number: "03",
            icon: BrainCircuit,
            title: "Start Asking",
            description: "Explore your codebase with AI-powered chat."
        }
    ];

    return (
        <div className="space-y-24 pb-16">

            {/* Hero Section */}
            <section className="relative py-16 lg:py-24">

                <div className="absolute top-10 left-1/4 h-72 w-72 rounded-full bg-indigo-600/10 blur-[100px] pointer-events-none" />

                <div className="grid items-center gap-14 lg:grid-cols-2">

                    {/* Hero Content */}
                    <div className="relative space-y-7">

                        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-sm font-medium text-indigo-300">
                            <Sparkles size={16} />
                            AI-Powered Codebase Assistant
                        </div>

                        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                            Understand your
                            <span className="block">
                                codebase with
                            </span>
                            <span className="bg-linear-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
                                Artificial Intelligence
                            </span>
                        </h1>

                        <p className="max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
                            Upload repositories, explore complex source code,
                            and ask intelligent questions using
                            Retrieval-Augmented Generation.
                            Spend less time searching and more time building.
                        </p>

                        <div className="flex flex-wrap gap-4">

                            <Link
                                to="/dashboard"
                                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-indigo-600 to-violet-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:-translate-y-1 hover:shadow-indigo-500/40"
                            >
                                Get Started
                                <ArrowRight
                                    size={19}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </Link>

                            <a
                                href="#features"
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-7 py-3.5 font-semibold text-slate-200 transition-all hover:bg-white/10"
                            >
                                <Code2 size={19} />
                                Explore Features
                            </a>

                        </div>

                        <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-400">
                            {[
                                "Context-aware AI",
                                "Semantic Search",
                                "Source Citations"
                            ].map((item) => (
                                <span
                                    key={item}
                                    className="flex items-center gap-2"
                                >
                                    <CheckCircle2
                                        size={16}
                                        className="text-cyan-400"
                                    />
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* AI Chat Preview */}
                    <div className="relative">

                        <div className="absolute -inset-4 rounded-3xl bg-linear-to-r from-indigo-600/20 to-violet-600/20 blur-2xl" />

                        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111827] shadow-2xl">

                            <div className="flex items-center justify-between border-b border-white/10 bg-white/3 px-5 py-4">

                                <div className="flex gap-2">
                                    <span className="h-3 w-3 rounded-full bg-red-400" />
                                    <span className="h-3 w-3 rounded-full bg-amber-400" />
                                    <span className="h-3 w-3 rounded-full bg-emerald-400" />
                                </div>

                                <span className="text-xs text-slate-400">
                                    RepoMindAI Preview
                                </span>

                                <Code2
                                    size={17}
                                    className="text-slate-500"
                                />
                            </div>

                            <div className="space-y-6 p-5 sm:p-7">

                                <div className="flex items-center gap-3">

                                    <div className="rounded-xl bg-indigo-500/15 p-3">
                                        <BrainCircuit
                                            size={25}
                                            className="text-indigo-400"
                                        />
                                    </div>

                                    <div>
                                        <h3 className="font-semibold text-white">
                                            Repository Assistant
                                        </h3>

                                        <p className="text-xs text-emerald-400">
                                            Ready to explore
                                        </p>
                                    </div>

                                </div>

                                <div className="ml-auto max-w-[90%] rounded-2xl rounded-tr-sm border border-indigo-500/20 bg-indigo-500/15 p-4 text-sm text-slate-200">
                                    How does the routing algorithm work
                                    in this repository?
                                </div>

                                <div className="space-y-4 rounded-2xl rounded-tl-sm border border-white/5 bg-[#1B2537] p-4">

                                    <div className="flex items-center gap-2 text-sm font-semibold text-violet-400">
                                        <Sparkles size={16} />
                                        RepoMindAI
                                    </div>

                                    <p className="text-sm leading-relaxed text-slate-300">
                                        The routing module uses Dijkstra's
                                        algorithm to calculate the shortest
                                        path between network nodes based on
                                        weighted edges.
                                    </p>

                                    <div className="overflow-x-auto rounded-lg border border-white/5 bg-[#0B1120] p-4 font-mono text-xs leading-7">

                                        <div className="text-violet-400">
                                            function dijkstra(graph, source) {"{"}
                                        </div>

                                        <div className="pl-4 text-cyan-300">
                                            const distances = {"{}"};
                                        </div>

                                        <div className="pl-4 text-slate-500">
                                            // Calculate shortest paths
                                        </div>

                                        <div className="text-violet-400">
                                            {"}"}
                                        </div>

                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        {["dijkstra.js", "routing.js"].map(
                                            (file) => (
                                                <span
                                                    key={file}
                                                    className="flex items-center gap-1.5 rounded-md border border-cyan-500/20 bg-cyan-500/5 px-2.5 py-1.5 text-xs text-cyan-400"
                                                >
                                                    <FileCode2 size={13} />
                                                    {file}
                                                </span>
                                            )
                                        )}
                                    </div>

                                </div>

                                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0B1120] px-4 py-3">

                                    <span className="text-sm text-slate-500">
                                        Ask anything about your code...
                                    </span>

                                    <div className="rounded-lg bg-indigo-600 p-2">
                                        <ArrowRight
                                            size={17}
                                            className="text-white"
                                        />
                                    </div>

                                </div>

                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="scroll-mt-24 space-y-10">

                <div className="space-y-3 text-center">

                    <span className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
                        Powerful Features
                    </span>

                    <h2 className="text-3xl font-bold text-white sm:text-4xl">
                        Everything you need to
                        <span className="text-indigo-400">
                            {" "}understand code
                        </span>
                    </h2>

                    <p className="mx-auto max-w-xl text-slate-400">
                        Intelligent tools designed to simplify codebase
                        exploration and developer productivity.
                    </p>

                </div>

                <div className="grid gap-6 md:grid-cols-3">

                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <article
                                key={feature.title}
                                className="group rounded-2xl border border-white/10 bg-[#172033]/70 p-7 transition-all duration-300 hover:-translate-y-2 hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/5"
                            >
                                <div
                                    className={`mb-6 inline-flex rounded-xl p-4 ${feature.background} ${feature.color}`}
                                >
                                    <Icon size={27} />
                                </div>

                                <h3 className="mb-3 text-xl font-bold text-white">
                                    {feature.title}
                                </h3>

                                <p className="text-sm leading-relaxed text-slate-400">
                                    {feature.description}
                                </p>

                            </article>
                        );
                    })}

                </div>
            </section>

            {/* How It Works */}
            <section className="space-y-10">

                <div className="space-y-3 text-center">

                    <span className="text-sm font-semibold uppercase tracking-widest text-violet-400">
                        Simple Workflow
                    </span>

                    <h2 className="text-3xl font-bold text-white sm:text-4xl">
                        How RepoMindAI works
                    </h2>

                    <p className="text-slate-400">
                        From repository to intelligent answers in three steps.
                    </p>

                </div>

                <div className="grid gap-6 md:grid-cols-3">

                    {steps.map((step) => {
                        const Icon = step.icon;

                        return (
                            <div
                                key={step.number}
                                className="relative rounded-2xl border border-white/10 bg-white/3 p-7"
                            >

                                <span className="absolute right-6 top-4 text-5xl font-black text-white/5">
                                    {step.number}
                                </span>

                                <Icon
                                    size={30}
                                    className="mb-5 text-violet-400"
                                />

                                <h3 className="mb-2 text-lg font-semibold text-white">
                                    {step.title}
                                </h3>

                                <p className="text-sm leading-relaxed text-slate-400">
                                    {step.description}
                                </p>

                            </div>
                        );
                    })}

                </div>
            </section>

            {/* CTA Section */}
            <section className="relative overflow-hidden rounded-3xl border border-indigo-500/20 bg-linear-to-br from-indigo-950/60 via-[#172033] to-violet-950/60 px-6 py-14 text-center">

                <div className="absolute left-1/2 top-0 h-40 w-72 -translate-x-1/2 rounded-full bg-indigo-500/15 blur-[80px]" />

                <div className="relative space-y-5">

                    <Zap
                        size={35}
                        className="mx-auto text-indigo-400"
                    />

                    <h2 className="text-3xl font-bold text-white">
                        Ready to explore your codebase?
                    </h2>

                    <p className="mx-auto max-w-lg text-slate-400">
                        Transform the way you understand, navigate and
                        interact with your source code.
                    </p>

                    <Link
                        to="/dashboard"
                        className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-indigo-600 to-violet-600 px-7 py-3.5 font-semibold text-white transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-500/30"
                    >
                        Start Exploring
                        <ArrowRight size={18} />
                    </Link>

                </div>
            </section>

            {/* Footer */}
            <footer className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-sm text-slate-500 sm:flex-row">

                <div className="flex items-center gap-2">
                    <BrainCircuit
                        size={21}
                        className="text-indigo-400"
                    />
                    <span className="font-semibold text-slate-300">
                        RepoMindAI
                    </span>
                </div>

                <p>
                    Built for developers. Powered by AI.
                </p>

                <p>
                    © {new Date().getFullYear()} RepoMindAI
                </p>

            </footer>

        </div>
    );
}