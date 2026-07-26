"use client";

import { useState } from "react";

type ChatInputProps = {
    onSend: (message: string) => void;
};

export default function ChatInput({ onSend }: ChatInputProps) {

    const [text, setText] = useState("");

    const sendMessage = () => {
        const message = text.trim();

        if (!message) return;

        onSend(message);
        setText("");
    };

    return (
        <footer className="border-t border-zinc-800 p-4">
            <div className="mx-auto flex max-w-3xl gap-3">

                <textarea
                    rows={1}
                    className="flex-1 resize-none rounded-xl bg-us px-4 py-3 outline-none"
                    placeholder="สอบถามข้อมูลจากหน่วยงาน..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown = {(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            sendMessage();
                        }
                    }}
                />

                <button
                    className="rounded-xl bg-send px-6 font-semibold hover:bg-blue-700"
                    onClick={sendMessage}
                >
                    ส่ง
                </button>

            </div>
        </footer>
    );
}