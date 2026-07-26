"use client";

import { useEffect, useRef } from "react";

import Message from "./Message";
import type { ChatMessage } from "@/types/chat";

type ChatProps = {
    messages: ChatMessage[];
    loading: boolean;
};

export default function Chat({ messages, loading }: ChatProps) {
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [messages]);

    return (
        <section className="flex-1 overflow-y-auto p-6">
            <div className="mx-auto max-w-3xl space-y-6">

                {messages.map(message => (
                    <Message
                        key={message.id}
                        role={message.role}
                    >
                        {message.content}
                    </Message>
                ))}

                {loading && (
                    <Message role="assistant">
                        กำลังคิด...
                    </Message>
                )}

                <div ref={bottomRef}></div>
            </div>
        </section>
    );
}