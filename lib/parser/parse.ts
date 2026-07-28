import {
    type MessageNode
} from "./types";

import { parseLines } from "./parseLines";

export function parseMessage(text: string): MessageNode[] {
    const nodes: MessageNode[] = [];
    return parseLines(text.split("\n"));
}