import { parseMessage } from "@/lib/parser/parse";

type MessageContentProps = {
    text: string;
};

export default function MessageContent({ text }: MessageContentProps) {
    const nodes = parseMessage(text);

function renderInline(text: string) {
    const parts = text.split(/(\*\*.*?\*\*|__.*?__|\*.*?\*|_.*?_)/g);

    return parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
            return (
                <strong key={index} className="msg-bold">
                    {part.slice(2, -2)}
                </strong>
            );
        }

        if (part.startsWith("__") && part.endsWith("__")) {
            return (
                <u key={index} className="msg-underline">
                    {part.slice(2, -2)}
                </u>
            );
        }

        if (
            (part.startsWith("*") && part.endsWith("*")) ||
            (part.startsWith("_") && part.endsWith("_"))
        ) {
            return (
                <em key={index} className="msg-italic">
                    {part.slice(1, -1)}
                </em>
            );
        }

        return part;
    });
}

    return (
        <>
            {nodes.map((node, index) => {
                switch (node.type) {
                    case "paragraph": {
                        return (
                            <p key={index} className="msg-paragraph">
                                {renderInline(node.text)}
                            </p>
                        );
                    }

                    case "header": {
                        switch (node.level) {
                            case 1:
                                return <h1 key={index} className="msg-header msg-header-1">{renderInline(node.text)}</h1>;

                            case 2:
                                return <h2 key={index} className="msg-header msg-header-2">{renderInline(node.text)}</h2>;

                            case 3:
                                return <h3 key={index} className="msg-header msg-header-3">{renderInline(node.text)}</h3>;

                            case 4:
                                return <h4 key={index} className="msg-header msg-header-4">{renderInline(node.text)}</h4>;

                            case 5:
                                return <h5 key={index} className="msg-header msg-header-5">{renderInline(node.text)}</h5>;

                            default:
                                return <h6 key={index} className="msg-header msg-header-6">{renderInline(node.text)}</h6>;
                        }
                    }
                    case "list": {
                        return node.ordered ? (
                            <ol key={index} className="msg-list msg-list-ordered">
                                {node.items.map((item, itemIndex) => (
                                    <li key={itemIndex}>
                                        {renderInline(item)}
                                    </li>
                                ))}
                            </ol>
                        ) : (
                            <ul key={index} className="msg-list">
                                {node.items.map((item, itemIndex) => (
                                    <li key={itemIndex}>
                                        {renderInline(item)}
                                    </li>
                                ))}
                            </ul>
                        );
                    }
                    case "block-quote": {
                        return (
                            <div key={index} className="msg-quote">
                                {renderInline(node.text)}
                            </div>
                        );
                    }
                    case "callout": {
                        return (
                            "test"
                        );
                    }
                }
            })}
        </>
    );
}