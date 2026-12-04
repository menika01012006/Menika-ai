import { useState } from "react";
import ChatInput from "./ChatInput";
import Message from "./Message";
function ChatWindow({messages,setMessages ,setConversations,
    activeChatId}) {
    //const [messages, setMessages] = useState([]);
    const [isTyping, setIsTyping] = useState(false);
    return (
        <div className="flex-1 h-screen flex flex-col bg-white overflow-hidden">
            <div className="flex-1 overflow-y-auto px-4 py-6 flex flex-col items-end gap-3">
                {messages.length === 0 ? (
                    <div className="my-auto  self-center flex flex-col items-center justify-center text-center">
                        <h1 className="text-3xl font-bold text-gray-800">Chat with AI</h1>
                        <h4 className="text-gray-500 text-lg mt-2">How can I help you</h4>
                    </div>
                ) : (
                    messages.map(function (msg, index) {
                        return <Message key={index} msg={msg} />;
                    })

                )}
                {isTyping && (
                    <p className="text-gray-500 text-sm self-start">
                        Menika AI is typing...
                    </p>
                )}
            </div>

            <div className="shrink-0 border-t border-gray-200 bg-white">
                <ChatInput
                    setMessages={setMessages}
                    setIsTyping={setIsTyping}
                    setConversations={setConversations}
    activeChatId={activeChatId}
                />
            </div>
        </div>
    );
}

export default ChatWindow;