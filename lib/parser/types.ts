import { InlineNode } from "./inline";

export const CALLOUT_VARIANTS = [
    "notice",
    "warning",
    "success"
] as const;

export type CalloutVariant =
    typeof CALLOUT_VARIANTS[number];

export type SourceItem = {
    title: InlineNode[];
    url: string;
    description: InlineNode[];
};

export type MessageNode =
    | {
        type: "paragraph";
        children: InlineNode[];
    }
    | {
        type: "header";
        level: number;
        children: InlineNode[];
    }
    | {
        type: "list";
        ordered: boolean;
        items: InlineNode[][];
    }
    | {
        type: "block-quote";
        children: InlineNode[];
    }
    | {
        type: "callout";
        variant: CalloutVariant;
        children: MessageNode[];
    }
    | {
        type: "source";
        items: SourceItem[];
    }
    | {
        type: "code-block";
        language: string;
        code: string;
    }| {
        type: "horizontal-rule";
    };