import LoginForm from "../components/auth/LoginForm";

export default function Login() {
    return (
        <section className="max-w-md mx-auto mt-12 bg-white border rounded-xl p-8 space-y-4">
            <h1 className="text-2xl font-bold">
                Welcome Back
            </h1>

            <p className="text-gray-500">
                Login to your RepoMindAI account
            </p>

            <LoginForm />
        </section>
    );
}