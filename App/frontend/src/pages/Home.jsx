import { useState } from "react";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
const Home = () => {
    const [messages, setMessages] = useState([]);
    return (
        <>
            <div className="flex w-full h-screen overflow-hidden">
                <Sidebar setMessages={setMessages}/>
                <ChatWindow messages ={messages} setMessages={setMessages}/>
            </div>
        </>
    );
}
export default Home;