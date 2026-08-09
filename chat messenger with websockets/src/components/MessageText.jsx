export default function MessageText({ message }) {
    return (
        <div className="flex flex-col gap-1">
            <div className="bg-mauve-400 text-mauve-12 p-2 rounded-lg max-w-[70%] break-words">
                <span className="text-black">{message}</span>
            </div>
        </div>
    )
}