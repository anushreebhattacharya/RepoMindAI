import RegisterForm from "../components/auth/RegisterForm";

export default function Register() {
    return (
        <section className="max-w-md mx-auto mt-12 bg-white border rounded-xl p-8 space-y-4">
            <h1 className="text-2xl font-bold">
                Create Account
            </h1>

            <p className="text-gray-500">
                Get started with RepoMindAI
            </p>

            <RegisterForm />
        </section>
    );
}