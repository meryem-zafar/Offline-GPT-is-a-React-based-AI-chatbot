import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyChats, dummyUserData } from "../assets/assets";

export const AppContext = createContext();

export const useAppContext = () => {
    return useContext(AppContext);
};

export const AppContextProvider = ({ children }) => {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [chats, setChats] = useState([]);
    const [selectedChat, setSelectedChat] = useState(null);
    const [theme, setTheme] = useState(
        localStorage.getItem("theme") || "light"
    );
    const [model, setModel] = useState(localStorage.getItem('model') || 'gemma:2b')
    const [temperature, setTemperature] = useState(parseFloat(localStorage.getItem('temperature') || '0.2'))

    useEffect(() => {
        localStorage.setItem('model', model)
    }, [model])

    useEffect(() => {
        localStorage.setItem('temperature', String(temperature))
    }, [temperature])

    const fetchUser = async () => {
        setUser(dummyUserData);
    };

    const fetchUsersChats = async () => {
        setChats(dummyChats);

        
            setSelectedChat(dummyChats[0]);
        
    };

    const createNewChat = (name = 'New Chat') => {
        const newChat = {
            _id: Date.now().toString(),
            userId: user?._id || 'guest',
            userName: user?.name || 'Guest',
            name,
            pinned: false,
            published: false,
            messages: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        setChats((prev) => [newChat, ...prev]);
        setSelectedChat(newChat);
        return newChat;
    };

    const deleteChat = (chatId) => {
        setChats((prev) => prev.filter((c) => c._id !== chatId));
        setSelectedChat((prev) => (prev && prev._id === chatId ? null : prev));
    };

    const renameChat = (chatId, newName) => {
        setChats((prev) => prev.map((c) => (c._id === chatId ? { ...c, name: newName, updatedAt: new Date().toISOString() } : c)));
        setSelectedChat((prev) => (prev && prev._id === chatId ? { ...prev, name: newName } : prev));
    };

    const togglePin = (chatId) => {
        setChats((prev) => {
            const updated = prev.map((c) => (c._id === chatId ? { ...c, pinned: !c.pinned } : c));
            // keep pinned chats at top
            updated.sort((a, b) => (b.pinned === a.pinned ? (new Date(b.updatedAt) - new Date(a.updatedAt)) : (b.pinned ? 1 : -1)));
            return updated;
        });
    };

    const togglePublish = (chatId) => {
        setChats((prev) => prev.map((c) => (c._id === chatId ? { ...c, published: !c.published } : c)));
    };

    // Theme Handling
    useEffect(() => {
        if (theme === "dark") {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }

        localStorage.setItem("theme", theme);
    }, [theme]);

    // Load Chats
    useEffect(() => {
        if (user) {
            fetchUsersChats();
        } else {
            setChats([]);
            setSelectedChat(null);
        }
    }, [user]);

    // Load User
    useEffect(() => {
        fetchUser();
    }, []);

    const value = {
        navigate,
        user,
        setUser,
        fetchUser,
        chats,
        setChats,
        createNewChat,
        deleteChat,
        renameChat,
        togglePin,
        togglePublish,
        selectedChat,
        setSelectedChat,
        theme,
        setTheme,
        model,
        setModel,
        temperature,
        setTemperature,
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};

export default useAppContext;