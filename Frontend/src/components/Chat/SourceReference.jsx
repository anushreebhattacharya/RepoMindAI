import CodeBlock from "./CodeBlock";

export default function SourceReference({ source }) {
    return (
        <details className="border rounded-lg p-3">
            <summary className="cursor-pointer break-all text-indigo-600">
                {source.filePath}

                {source.startLine != null &&
                    ` (Lines ${source.startLine}–${source.endLine})`}
            </summary>

            {source.content && (
                <div className="mt-3">
                    <CodeBlock code={source.content} />
                </div>
            )}
        </details>
    );
}