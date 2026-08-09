export default function MessageText({ message }) {
    return (
        <div className="flex flex-col items-center justify-center gap-1">
            <div className="flex items-center justify-center bg-mauve-400 text-mauve-12 p-2 rounded-lg max-w-[70%] break-words">
                <span className="text-black text-center">{message}</span>
            </div>
        </div>
    )
}