import { } from "react";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
const Home = () => {
    return (
        <>
            <div className="flex w-full h-screen overflow-hidden">
                <Sidebar />
                <ChatWindow />
            </div>
        </>
    );
}
export default Home;