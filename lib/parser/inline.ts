export type InlineNode =
    | {
        type: "text";
        text: string;
    }
    | {
        type: "bold";
        children: InlineNode[];
    }
    | {
        type: "italic";
        children: InlineNode[];
    }
    | {
        type: "underline";
        children: InlineNode[];
    }
    | {
        type: "strikethrough";
        children: InlineNode[];
    }
    | {
        type: "code";
        text: string;
    }
    | {
        type: "link";
        href: string;
        children: InlineNode[];
    };

type ContainerNode = Extract<
    InlineNode,
    { children: InlineNode[]; type: string }
>;

type ContainerType = Exclude<ContainerNode["type"], "link"> | "code";

export function parseInline(text: string): InlineNode[] {
    const code = parseInlineCode(text);
    if (code) return code;

    const link = parseLink(text);
    if (link) return link;

    const bold = parseBold(text);
    if (bold) return bold;

    const underline = parseUnderline(text);
    if (underline) return underline;

    const strike = parseStrikethrough(text);
    if (strike) return strike;

    const italica = parseItalicA(text);
    if (italica) return italica;

    const italicu = parseItalicU(text);
    if (italicu) return italicu;

    return [
        {
            type: "text",
            text
        }
    ];
}

function parseInlineCode(text: string): InlineNode[] | null {
    return parseWrapped(/`(.+?)`/, text, "code");
}

function parseBold(text: string): InlineNode[] | null {
    return parseWrapped(/\*\*(.+?)\*\*/, text, "bold");
}

function parseItalicA(text: string): InlineNode[] | null {
    return parseWrapped(/\*(.+?)\*/, text, "italic");
}

function parseItalicU(text: string): InlineNode[] | null {
    return parseWrapped(/_(.+?)_/, text, "italic");
}

function parseUnderline(text: string): InlineNode[] | null {
    return parseWrapped(/__(.+?)__/, text, "underline");
}

function parseStrikethrough(text: string): InlineNode[] | null {
    return parseWrapped(/~~(.+?)~~/, text, "strikethrough");
}

function parseLink(text: string): InlineNode[] | null {
    const match = text.match(/\[([^\[\]]+)\]\(([^()]+)\)/);

    if (match === null) return null;

    const index = match.index ?? 0;

    const before = text.slice(0, index);
    const [full, label, href] = match;
    const after = text.slice(index + full.length);

    const nodes: InlineNode[] = [];

    if (before) nodes.push(...parseInline(before));

    nodes.push({
        type: "link",
        href,
        children: parseInline(label)
    });

    if (after) nodes.push(...parseInline(after));

    return nodes;
}

function parseWrapped(match: RegExp, text: string, nodeType: ContainerType): InlineNode[] | null {
    const m = text.match(match);
    if (m === null) return null;

    const index = m.index ?? 0;

    const before = text.slice(0, index);
    const [full, inside] = m;
    const after = text.slice(index + full.length);

    const nodes: InlineNode[] = [];

    if (before) nodes.push(...parseInline(before));

    if (nodeType === "code") {
        nodes.push({
            type: nodeType,
            text: inside
        });
    } else {
        nodes.push({
            type: nodeType,
            children: parseInline(inside)
        });
    }

    if (after) nodes.push(...parseInline(after));

    return nodes;
}