import { parseMessage } from "@/lib/parser/parse";
import { renderBlocks } from "./renderBlocks";

type MessageContentProps = {
    text: string;
};

export default function MessageContent({ text }: MessageContentProps) {
    const nodes = parseMessage(text);
    
    return (
        <div className="msg-content">
            {renderBlocks(nodes)}
        </div>
    );
}