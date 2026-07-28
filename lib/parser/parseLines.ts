import { parseInline } from "./inline";

import {
    CALLOUT_VARIANTS,
    type CalloutVariant,
    type MessageNode,
    type SourceItem
} from "./types";

import {
    parseHeader,
    parseList,
    parseBlockQuote,
    parseCallout,
    parseSource,
    parseCodeBlock,
    parseHorizontalRule
} from "./block";

export function parseLines(lines: string[]): MessageNode[] {
    const nodes: MessageNode[] = [];

    for (let i = 0; i < lines.length; i++) {
        if (!lines[i].trim()) continue;

        // Code Block (First priority)

        const codeBlock = parseCodeBlock(lines, i);

        if (codeBlock) {
            nodes.push(codeBlock.node);
            i = codeBlock.nextIndex;
            continue;
        }

        // ---

        const horizontalRule = parseHorizontalRule(lines, i);

        if (horizontalRule) {
            nodes.push(horizontalRule.node);
            i = horizontalRule.nextIndex;
            continue;
        }

        // Header 1-6

        const header = parseHeader(lines, i);

        if (header) {
            nodes.push(header.node);
            i = header.nextIndex;
            continue;
        }

        // Source

        const source = parseSource(lines, i);

        if (source) {
            nodes.push(source.node);
            i = source.nextIndex;
            continue;
        }

        // Callout

        const callout = parseCallout(lines, i);

        if (callout) {
            nodes.push(callout.node);
            i = callout.nextIndex;
            continue;
        }

        // List (Bullet/Ordered)

        const list = parseList(lines, i);

        if (list) {
            nodes.push(list.node);
            i = list.nextIndex;
            continue;
        }

        // Block Quote
        const quote = parseBlockQuote(lines, i);

        if (quote) {
            nodes.push(quote.node);
            i = quote.nextIndex;
            continue;
        }

        // Paragraph
        nodes.push({
            type: "paragraph",
            children: parseInline(lines[i])
        });
    }

    return nodes;
}