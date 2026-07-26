export const CALLOUT_VARIANTS = [
    "notice",
    "warning",
    "success"
] as const;

export type CalloutVariant =
    typeof CALLOUT_VARIANTS[number];

export type MessageNode =
    | {
        type: "paragraph";
        text: string;
    }
    | {
        type: "header";
        level: number;
        text: string;
    }
    | {
        type: "list";
        ordered: boolean;
        items: string[];
    }
    | {
        type: "block-quote";
        text: string;
    }
    | {
        type: "callout",
        variant: CalloutVariant,
        text: string
    };