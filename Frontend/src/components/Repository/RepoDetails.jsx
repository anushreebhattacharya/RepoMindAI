import FileExplorer from "./FileExplorer";
import Button from "../common/Button";

export default function RepoDetails({
    repository,
    onChat,
    onDelete,
    busy
}) {
    return (
        <section className="space-y-5">
            <h1 className="text-3xl font-bold break-all">
                {repository.name}
            </h1>

            <div className="bg-white border rounded-xl p-5">
                <p>Status: {repository.ingestionStatus}</p>
                <p>Total files: {repository.totalFiles}</p>
                <p>Total chunks: {repository.totalChunks}</p>

                {repository.errorMessage && (
                    <p className="text-red-600">
                        {repository.errorMessage}
                    </p>
                )}
            </div>

            <div className="flex gap-3">
                <Button
                    disabled={
                        busy ||
                        repository.ingestionStatus !== "completed"
                    }
                    onClick={onChat}
                >
                    Start AI Chat
                </Button>

                <Button
                    disabled={
                        busy ||
                        repository.ingestionStatus === "processing"
                    }
                    onClick={onDelete}
                    className="bg-red-600 hover:bg-red-700"
                >
                    Delete Repository
                </Button>
            </div>

            <FileExplorer files={repository.files || []} />
        </section>
    );
}