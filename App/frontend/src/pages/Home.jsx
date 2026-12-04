import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
const Home = () => {
    const [messages, setMessages] = useState([]);
    const initialChatId = Date.now();

    const [conversations, setConversations] = useState([{
        id: initialChatId,
        title: "New Chat",
        messages: []
    }]);
    const [activeChatId, setActiveChatId] = useState(initialChatId);
    useEffect(function () {
        if (activeChatId === null) {
            return;
        }

        setConversations(function (prevConversations) {
            return prevConversations.map(function (chat) {
                if (chat.id === activeChatId) {
                    return {
                        ...chat,
                        messages: messages
                    };
                }

                return chat;
            });
        });
    }, [messages, activeChatId]);
    function handleNewChat() {
        const newChat = {
            id: Date.now(),
            title: "New Chat",
            messages: []
        };
        setConversations(function (prev) {
            return [...prev, newChat];
        });

        setActiveChatId(newChat.id);
        setMessages([]);
    }
    function handleSelectChat(id){
        const SelectedChat=conversations.find(function(chat){
            return chat.id===id;
        });
        setActiveChatId(id);
        setMessages(SelectedChat.messages);
    }
    console.log(conversations);
    return (
        <>
            <div className="flex w-full h-screen overflow-hidden">
                <Sidebar setMessages={setMessages} handleNewChat={handleNewChat} conversations={conversations}
                handleSelectChat={handleSelectChat}/>
                <ChatWindow messages={messages} setMessages={setMessages} setConversations={setConversations}
                    activeChatId={activeChatId} />
            </div>
        </>
    );
}
export default Home;