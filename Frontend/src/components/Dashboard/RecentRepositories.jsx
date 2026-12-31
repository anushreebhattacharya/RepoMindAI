import RepoList from "../Repository/RepoList";

export default function RecentRepositories({
    repositories = []
}) {
    return (
        <section className="space-y-3">
            <h2 className="font-bold text-xl">
                Recent repositories
            </h2>

            <RepoList
                repositories={repositories.slice(0, 6)}
            />
        </section>
    );
}