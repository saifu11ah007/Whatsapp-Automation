import { useEffect, useState, useRef } from "react";
import api from "../services/api";
import "./ChatWindow.css";

export default function ChatWindow({ selectedCustomer }) {
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");
    const messagesEndRef = useRef(null);

    useEffect(() => {
        if (!selectedCustomer) return;

        loadMessages();

        const interval = setInterval(() => {
            loadMessages();
        }, 2000);

        return () => clearInterval(interval);

    }, [selectedCustomer]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [messages]);

    async function loadMessages() {
        try {
            const res = await api.get(
                `/messages/${selectedCustomer.Phone}`
            );

            const sortedMessages = res.data
                .filter(
                    (msg) =>
                        msg.message &&
                        msg.message.trim() !== ""
                )
                .sort(
                    (a, b) =>
                        new Date(a.timestamp) -
                        new Date(b.timestamp)
                );

            setMessages(sortedMessages);

        } catch (err) {
            console.log(err);
        }
    }

    async function sendMessage() {
        if (!newMessage.trim()) return;

        try {
            await api.post("/send-message", {
                phone: selectedCustomer.Phone,
                message: newMessage,
            });

            // Show immediately in UI
            setMessages((prev) => [
                ...prev,
                {
                    _id: Date.now(),
                    phone: selectedCustomer.Phone,
                    sender: "human",
                    message: newMessage,
                    timestamp: new Date().toISOString(),
                },
            ]);

            setNewMessage("");

            // Keep sorted after sending
            setTimeout(() => {
                loadMessages();
            }, 500);

        } catch (err) {
            console.log(err);
        }
    }

    if (!selectedCustomer) {
        return (
            <div className="chatWindow">
                <div className="emptyChat">
                    <h2>Select a customer</h2>
                    <p>Choose a conversation from the left panel.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="chatWindow">

            {/* Header */}

            <div className="chatHeader">

                <div>

                    <h2>
                        {selectedCustomer.Name || "Unknown Customer"}
                    </h2>

                    <span>
                        {selectedCustomer.Phone}
                    </span>

                </div>

            </div>

            {/* Messages */}

            <div className="messages">

                {messages.map((msg) => (

                    <div
                        key={msg._id}
                        className={`bubbleRow ${msg.sender}`}
                    >

                        <div
                            className={`bubble ${msg.sender}`}
                        >

                            <div className="messageText">

                                {msg.message}

                            </div>

                            <small className="messageTime">

                                {new Date(msg.timestamp).toLocaleTimeString(
                                    [],
                                    {
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    }
                                )}

                            </small>

                        </div>

                    </div>

                ))}

                <div ref={messagesEndRef}></div>

            </div>

            {/* Input */}

            <div className="chatInput">

                <input
                    type="text"
                    placeholder="🙂 Type a message..."
                    value={newMessage}
                    onChange={(e) =>
                        setNewMessage(e.target.value)
                    }
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            sendMessage();
                        }
                    }}
                />

                <button onClick={sendMessage}>
                    Send
                </button>

            </div>

        </div>
    );
}