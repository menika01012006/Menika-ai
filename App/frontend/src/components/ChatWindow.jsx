import { useState } from "react";
import ChatInput from "./ChatInput";
const ChatWindow = () => {
    const [messages, setMessages] = useState([]);
    return (
        <div className="flex-1 h-screen flex flex-col bg-white">
            <div className="flex-1 flex flex-col items-center justify-center">

                {messages.length === 0 && (
                    <>
                        <h1 className="text-3xl font-bold text-gray-800">Chat with AI</h1>
                        <h4 className="text-gray-500 text-lg mt-2">How can I help you</h4>
                    </>
                )}

            </div>
            {messages.map(function (msg, index) {
                return (
                    <p key={index}>{msg}</p>
                );
            })}
            <ChatInput setMessages={setMessages} />

        </div>
    );
};
export default ChatWindow;