
const Message = ({ msg }) => {
    return (
        <div className={`text-white px-4 py-2 rounded-2xl max-w-[80%] ${msg.sender === "user" ? "bg-blue-500" : "bg-gray-200 text-gray-800"
            }`}>
            {msg.text}
        </div>
    );

}
export default Message;