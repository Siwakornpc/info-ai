"use client";

import { useRef, useState } from "react";

type ChatInputProps = {
    onSend: (message: string) => void;
};

export default function ChatInput({ onSend }: ChatInputProps) {
    const [text, setText] = useState("");
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const resizeTextarea = (textarea: HTMLTextAreaElement) => {
        textarea.style.height = "auto";
        textarea.style.height = `${textarea.scrollHeight + 2}px`;
    };

    const sendMessage = () => {
        const message = text.trim();

        if (!message) return;

        onSend(message);
        setText("");

        if (textareaRef.current) {
            textareaRef.current.style.height = "auto";
        }
    };

    return (
        <footer className="border-t border-zinc-800 p-4">
            <div className="mx-auto flex max-w-3xl items-end gap-3">
                <textarea
                    ref={textareaRef}
                    rows={1}
                    className="flex-1 resize-none overflow-y-auto rounded-xl bg-us px-4 py-3 outline-none"
                    style={{
                        maxHeight: `${48 * 5 + 2}px`
                    }}
                    placeholder="สอบถามข้อมูลจากหน่วยงาน..."
                    value={text}
                    onChange={(e) => {
                        setText(e.target.value);
                        resizeTextarea(e.target);
                    }}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            sendMessage();
                        }
                    }}
                />

                <button
                    className="rounded-xl bg-send px-6 py-3 font-semibold hover:bg-blue-700"
                    onClick={sendMessage}
                >
                    ส่ง
                </button>
            </div>
        </footer>
    );
}