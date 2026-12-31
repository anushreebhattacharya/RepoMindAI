import { Link } from "react-router-dom";
import formatDate from "../../utils/formatDate";

export default function RepoCard({ repository }) {
    return (
        <Link
            to={`/repository/${repository._id}`}
            className="block bg-white border rounded-xl p-5 hover:border-indigo-500 hover:shadow-md transition"
        >
            <h3 className="font-bold text-lg break-all">
                {repository.name}
            </h3>

            <div className="flex gap-4 my-3 text-sm text-gray-600">
                <span>{repository.totalFiles} files</span>
                <span>{repository.totalChunks} chunks</span>
            </div>

            <p className="text-sm text-indigo-600">
                {repository.ingestionStatus}
            </p>

            <p className="text-xs text-gray-500 mt-3">
                Created: {formatDate(repository.createdAt)}
            </p>
        </Link>
    );
}