import useAuth from "../hooks/useAuth";
import { Link } from "react-router-dom";

export default function Profile() {
    const { user } = useAuth();

    if (!user) return null;

    return (
        <div className="max-w-xl mx-auto mt-10 bg-white rounded-xl shadow-lg p-8">
            <h1 className="text-3xl font-bold mb-6">
                My Profile
            </h1>

            <div className="w-20 h-20 bg-indigo-600 text-white rounded-full flex items-center justify-center text-3xl font-bold mb-6">
                {user.name?.charAt(0).toUpperCase()}
            </div>

            <div className="space-y-4">
                <div>
                    <p className="text-gray-500">Full Name</p>
                    <p className="font-semibold">{user.name}</p>
                </div>

                <div>
                    <p className="text-gray-500">Email Address</p>
                    <p className="font-semibold">{user.email}</p>
                </div>
            </div>

            <Link
                to="/dashboard"
                className="inline-block mt-6 bg-indigo-600 text-white px-5 py-3 rounded-lg"
            >
                Back to Dashboard
            </Link>
        </div>
    );
}