"use client";

import { useEffect, useState } from "react";
import { codeToHtml } from "shiki";

type CodeBlockProps = {
    code: string;
    language: string;
};

export default function CodeBlock({
    code,
    language
}: CodeBlockProps) {
    const [html, setHtml] = useState("");

    const LANGUAGE_ALIASES: Record<string, string> = {
        js: "javascript",
        javascript: "javascript",

        ts: "typescript",
        typescript: "typescript",

        html: "html",
        xml: "xml",

        css: "css",

        json: "json",

        text: "text",
        plaintext: "text",
        none: "text"
    };

    const normalizedLanguage =
        LANGUAGE_ALIASES[
            language.toLowerCase()
        ] ?? language.toLowerCase();

    useEffect(() => {
        let cancelled = false;

        async function highlight() {
            try {
                const result = await codeToHtml(
                    code,
                    {
                        lang: normalizedLanguage,
                        theme: "one-dark-pro"
                    }
                );

                if (!cancelled) {
                    setHtml(result);
                }
            } catch {
                // ถ้า Shiki ไม่รองรับภาษา
                // ให้แสดง code ปกติ
                if (!cancelled) {
                    setHtml("");
                }
            }
        }

        highlight();

        return () => {
            cancelled = true;
        };

    }, [code, language]);

    // ระหว่าง Shiki กำลังโหลด
    if (!html) {
        return (
            <pre className="msg-code-block">
                <code>
                    {code}
                </code>
            </pre>
        );
    }

    return (
        <div
            className="msg-code-block"
            dangerouslySetInnerHTML={{
                __html: html
            }}
        />
    );
}