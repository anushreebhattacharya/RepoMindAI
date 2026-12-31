import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <section className="text-center py-24 space-y-5">
            <h1 className="text-7xl font-bold text-indigo-600">
                404
            </h1>

            <h2 className="text-2xl font-semibold">
                Page Not Found
            </h2>

            <p className="text-gray-500">
                The page you are looking for does not exist.
            </p>

            <Link
                to="/"
                className="inline-block bg-indigo-600 text-white px-5 py-3 rounded-lg"
            >
                Return Home
            </Link>
        </section>
    );
}