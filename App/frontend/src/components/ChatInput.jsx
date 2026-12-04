import { useState } from "react"

const ChatInput = ({ setMessages, setIsTyping, setConversations,
    activeChatId }) => {
    const [message, setMessage] = useState("");
    function handlesend() {
        if (message.trim() === "") {
            return;
        }
        setConversations(function (prevConversations) {
            return prevConversations.map(function (chat) {
                if (chat.id === activeChatId && chat.title === "New Chat") {
                    return {
                        ...chat,
                        title: message.trim().slice(0, 30)
                    };
                }

                return chat;
            });
        });
        console.log(message);

        setMessages(function (prevMessages) {
            return [...prevMessages, { text: message, sender: "user" }

            ];
        });
        setIsTyping(true);
        setTimeout(function () {
            setMessages(function (prevMessages) {
                return [...prevMessages, {
                    text: "Hello! How can I help you?",
                    sender: "ai"
                }];
            });
            setIsTyping(false);
        }, 2000);
        setMessage("");

    }
    return (
        <div className="w-full max-w-3xl mx-auto flex items-center gap-2 border rounded-xl p-2 mb-6 shadow-sm">
            <input className="flex-1 outline-none bg-transparent p-2" value={message}
                onChange={function (e) {
                    setMessage(e.target.value);
                }}
                onKeyDown={function (e) {
                    if (e.key === "Enter") {
                        handlesend();
                    }
                }}
                placeholder="Message Menika AI..."
            />
            <button className="bg-blue-500 text-white rounded-lg px-4 py-2 hover:bg-blue-600" disabled={message.trim() === ""} onClick={handlesend}>send</button>

        </div>
    );
}
export default ChatInput;