import { parseLines } from "./parseLines";

export function parseMessage(text: string) {
    return parseLines(text.split("\n"));
}

export { parseLines };