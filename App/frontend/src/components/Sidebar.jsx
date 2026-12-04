const Sidebar = ({ setMessages, handleNewChat, conversations, handleSelectChat }) => {
    const chats = ["react rearning", "java", "Dsa"];
    return (

        <div className="w-64 h-screen bg-gray-50 border-r p-4 flex flex-col">
            <h2 className="text-2x1 font-bold text-gray-800">Menika-AI</h2>
            <button className="bg-blue-500 text-white rounded-lg px-4 py-2 hover:bg-blue-600" onClick={handleNewChat} > New Chat</button>
            <h3 >Recent chat</h3>

            {conversations.filter(function (chat) {
                return chat.title !== "New Chat";
            }).map(function (chat) {
                return (
                    <button key={chat.id}
                        onClick={function () {
                            handleSelectChat(chat.id);
                        }}
                        className="text-left p-2 rounded-lg hover:bg-gray-200"
                    >
                        {chat.title}
                    </button>
                );
            })}
        </div>

    );

};
export default Sidebar;