export default function Loader({ text = "Loading..." }) {
    return (
        <p
            role="status"
            className="p-4 text-indigo-600 animate-pulse"
        >
            {text}
        </p>
    );
}