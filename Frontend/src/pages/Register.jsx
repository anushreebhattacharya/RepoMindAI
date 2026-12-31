
import { BrainCircuit, Sparkles } from "lucide-react";
import RegisterForm from "../components/auth/RegisterForm";

export default function Register() {
    return (
        <section className="flex min-h-[75vh] items-center justify-center py-12">

            <div className="relative w-full max-w-md">

                <div className="absolute -inset-6 rounded-3xl bg-linear-to-r from-indigo-600/15 to-violet-600/15 blur-3xl pointer-events-none" />

                <div className="relative space-y-7 rounded-2xl border border-white/10 bg-[#172033]/80 p-7 shadow-2xl backdrop-blur-xl sm:p-10">

                    <div className="space-y-4 text-center">

                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-600 to-violet-600 shadow-lg shadow-indigo-500/25">

                            <BrainCircuit
                                size={34}
                                className="text-white"
                            />

                        </div>

                        <div className="space-y-2">

                            <h1 className="text-3xl font-bold tracking-tight text-white">
                                Create Account
                            </h1>

                            <p className="text-sm text-slate-400">
                                Start your journey with RepoMindAI
                            </p>

                        </div>

                    </div>

                    <RegisterForm />

                    <div className="flex items-center justify-center gap-2 border-t border-white/10 pt-5 text-xs text-slate-500">

                        <Sparkles
                            size={14}
                            className="text-indigo-400"
                        />

                        A smarter way to understand code

                    </div>

                </div>
            </div>

        </section>
    );
}
