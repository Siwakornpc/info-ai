"use client";

import { useEffect, useState } from "react";

import MessageContent from "./MessageContent";

type Props = {
    role: "user" | "assistant";
    children: React.ReactNode;
    thinking: string;
    onTyping?: () => void;
};

export default function Message({
    role,
    children,
    thinking,
    onTyping
}: Props) {

    const fullText = String(children);

    const [displayedText, setDisplayedText] =
        useState(
            role === "assistant"
                ? ""
                : fullText
        );

    useEffect(() => {

        // ข้อความของผู้ใช้แสดงทันที
        if (role === "user") {
            setDisplayedText(fullText);
            return;
        }

        // รีเซ็ตก่อนเริ่ม animation
        setDisplayedText("");

        let index = 0;

        const interval = window.setInterval(() => {

            index += 2;

            setDisplayedText(
                fullText.slice(0, index)
            );

            onTyping?.();

            if (index >= fullText.length) {
                window.clearInterval(interval);
            }

        }, 5);

        return () => {
            window.clearInterval(interval);
        };

    }, [fullText, role]);

    return (
        <div className={`msg ${role}`}>

            <div
                className={`
                    bubble
                    chat-bubble
                    ${role === "user"
                        ? "bg-us"
                        : "bg-them"
                    }
                    ${
                        role === "assistant" &&
                        thinking === "true"
                            ? "loading-animation"
                            : ""
                    }
                `}
            >
                <MessageContent
                    text={displayedText}
                />
            </div>

        </div>
    );
}