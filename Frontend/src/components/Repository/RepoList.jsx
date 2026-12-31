import RepoCard from "./RepoCard";

export default function RepoList({ repositories = [] }) {
    if (!repositories.length) {
        return (
            <div className="text-center border rounded-xl p-10">
                <h2 className="font-semibold">
                    No repositories yet
                </h2>

                <p className="text-gray-500 mt-2">
                    Upload a ZIP file to get started.
                </p>
            </div>
        );
    }

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {repositories.map((repository) => (
                <RepoCard
                    key={repository._id}
                    repository={repository}
                />
            ))}
        </div>
    );
}