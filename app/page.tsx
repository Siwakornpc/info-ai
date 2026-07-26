"use client";

import { useState } from "react";

import Header from "@/components/Header";
import Chat from "@/components/Chat";
import ChatInput from "@/components/ChatInput";
import type { ChatMessage } from "@/types/chat";

export default function Home() {

    const [messages, setMessages] = useState<ChatMessage[]>([
        {
            id: 1,
            role: "assistant",
            content: "สวัสดีครับ มีอะไรให้ช่วยครับ?"
        }
    ]);

    const [loading, setLoading] = useState(false);

    return (
        <main className="flex h-screen flex-col bg-zinc-950 text-white">
            <Header />
            <Chat
                messages = {messages}
                loading={loading}
            />
            <ChatInput
                onSend={async (message) => {
                    setMessages((prev) => [
                        ...prev,
                        {
                            id: Date.now(),
                            role: "user",
                            content: message,
                        },
                    ]);
                    try {
                        setLoading(true);

                        const res = await fetch("/api/chat", {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                            },
                            body: JSON.stringify({
                                message,
                            }),
                        });

                        const data = await res.json();

                        setMessages((prev) => [
                            ...prev,
                            {
                                id: Date.now() + 1,
                                role: "assistant",
                                content: data.reply,
                            },
                        ]);
                    } catch (err) {
                        setMessages((prev) => [
                            ...prev,
                            {
                                id: Date.now() + 1,
                                role: "assistant",
                                content: "ขออภัย ระบบไม่สามารถเชื่อมต่อ AI ได้",
                            },
                        ]);
                    } finally {
                        setLoading(false);
                    }
                }}
            />
        </main>
    );
}