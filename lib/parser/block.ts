import {
    CALLOUT_VARIANTS,
    type CalloutVariant,
    type MessageNode,
    type SourceItem
} from "./types";

import { parseLines } from "./parseLines";
import { parseInline, type InlineNode } from "./inline";

export type ParseResult = {
    node: MessageNode;
    nextIndex: number;
};

export function parseHeader(
    lines: string[],
    start: number
): ParseResult | null {

    const line = lines[start];

    const match = line.match(/^(#{1,6})\s+(.*)$/);

    if (!match) return null;

    return {
        node: {
            type: "header",
            level: match[1].length,
            children: parseInline(match[2])
        },
        nextIndex: start
    };
}

export function parseList(
    lines: string[],
    start: number
): ParseResult | null {
    const line = lines[start];

    const unordered = /^\s*[-*]\s/;
    const ordered = /^\s*\d+\.\s/;

    if (!unordered.test(line) && !ordered.test(line)) return null;

    const isOrdered = ordered.test(line);
    const regex = isOrdered
        ? /^\s*\d+\.\s/
        : /^\s*[-*]\s/;

    const items: InlineNode[][] = [];
    let i = start;

    while (i < lines.length && regex.test(lines[i])) {
        const text = lines[i].replace(regex, "");
        items.push(parseInline(text));

        i++;
    }

    return {
        node: {
            type: "list",
            ordered: isOrdered,
            items
        },
        nextIndex: i - 1
    };
}

export function parseBlockQuote(
    lines: string[],
    start: number
): ParseResult | null {
    const line = lines[start];

    if (!/^\s*>\s?/.test(line)) {
        return null;
    }

    return {
        node: {
            type: "block-quote",
            children: parseInline(line.replace(/^\s*>\s?/, ""))
        },
        nextIndex: start
    };
}

export function isCalloutVariant(
    value: string
): value is CalloutVariant {
    return CALLOUT_VARIANTS.includes(
        value as CalloutVariant
    );
}

export function parseCallout(
    lines: string[],
    start: number
): ParseResult | null {
    const line = lines[start];
    const match = line.match(/^@([a-zA-Z][\w-]*)$/);

    if (!match) return null;

    const variant = match[1];
    
    if (!isCalloutVariant(variant)) return null;

    const content: string[] = [];
    let i = start + 1;
    
    while (i < lines.length && lines[i].trim() !== "@end") {
        content.push(lines[i]);
        i++;
    }

    return {
        node: {
            type: "callout",
            variant,
            children: parseLines(content)
        },
        nextIndex: i
    };
}

export function parseSource(
    lines: string[],
    start: number
): ParseResult | null {
    const line = lines[start];

    if (line.trim() !== "@source") return null;

    const items: SourceItem[] = [];

    let i = start + 1;

    while (i < lines.length && lines[i].trim() !== "@end") {
        // ข้ามบรรทัดว่าง
        if (!lines[i].trim()) {
            i++;
            continue;
        }

        const match = lines[i].match(/^\[(.+?)\]\((.+?)\)$/);

        if (!match) {
            i++;
            continue;
        }

        const [, title, url] = match;

        let description = "";

        if (
            i + 1 < lines.length &&
            lines[i + 1].trim() !== "@end" &&
            !/^\[(.+?)\]\((.+?)\)$/.test(lines[i + 1].trim())
        ) {
            description = lines[++i].trim();
        }

        items.push({
            title: parseInline(title),
            url,
            description: parseInline(description)
        });
        i++;
    }

    return {
        node: {
            type: "source",
            items
        },
        nextIndex: i
    }
}

export function parseCodeBlock(
    lines: string[],
    start: number
): ParseResult | null {
    const line = lines[start];
    const match = line.match(/^.*?```(\w+)\s*$/);

    if (!match) return null;

    const language = match[1] ?? "text";

    const content: string[] = [];
    let i = start + 1;
    
    while (i < lines.length && !/^.*?```/.test(lines[i])) {
        content.push(lines[i]);
        i++;
    }

    return {
        node: {
            type: "code-block",
            language,
            code: content.join("\n")
        },
        nextIndex: i
    };
}

export function parseHorizontalRule(
    lines: string[],
    start: number
): ParseResult | null {
    const line = lines[start];

    if (!/^\s*---+\s*$/.test(line)) {
        return null;
    }

    return {
        node: {
            type: "horizontal-rule"
        },
        nextIndex: start
    };
}