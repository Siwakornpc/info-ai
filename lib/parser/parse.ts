import {
    CALLOUT_VARIANTS,
    type CalloutVariant,
    type MessageNode
} from "./types";

export function parseMessage(text: string): MessageNode[] {
    const nodes: MessageNode[] = [];
    const lines = text.split("\n");

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];

        if (!line.trim()) continue;

        // Header 1-6
        const matchHeader = line.match(/^(#{1,6})\s+(.*)$/);

        if (matchHeader) {
            nodes.push({
                type: "header",
                level: matchHeader[1].length,
                text: matchHeader[2]
            });
            continue;
        }

        // Callout

        const matchCallout = line.match(/^@([a-zA-Z][\w-]*)$/);

        if (matchCallout) {
            const variant = matchCallout[1];

            if (!isCalloutVariant(variant)) {
                continue;
            }

            if (!CALLOUT_VARIANTS.includes(variant as CalloutVariant)) {
                continue;
            }

            function isCalloutVariant(value: string): value is CalloutVariant {
                return CALLOUT_VARIANTS.includes(value as CalloutVariant);
            }

            const content: string[] = [];
            i++;

            while (
                i < lines.length &&
                lines[i].trim() !== "@end"
            ) {
                content.push(lines[i]);
                i++;
            }

            nodes.push({
                type: "callout",
                variant,
                text: content.join("\n")
            });

            continue;
        }

        // List (Bullet/Ordered)

        if (/^\s*[\-*]\s/.test(line)) {
            const items: string[] = [];
            
            while (i < lines.length && /^\s*[-*]\s/.test(lines[i])) {
                const item = lines[i].replace(/^\s*[-*]\s/, "");

                items.push(item);
                i++;
            }

            nodes.push({
                type: "list",
                ordered: false,
                items
            });

            i--;
            continue;
        }

        if (/^\s*\d+\.\s/.test(line)) {
            const items: string[] = [];
            
            while (i < lines.length && /^\s*\d+\.\s/.test(lines[i])) {
                const item = lines[i].replace(/^\s*\d+\.\s/, "");

                items.push(item);
                i++;
            }

            nodes.push({
                type: "list",
                ordered: true,
                items
            });

            i--;
            continue;
        }

        // Block Quote
        if (/^\s*>\s/.test(line)) {
            const text = line.replace(/^\s*>\s/, "");
            nodes.push({
                type: "block-quote",
                text: text
            });
            continue;
        }

        // Paragraph
        nodes.push({
            type: "paragraph",
            text: line
        });
    }

    return nodes;

}