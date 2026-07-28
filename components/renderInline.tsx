import { InlineNode, parseInline } from "@/lib/parser/inline";

export function renderInline(nodes: InlineNode[]) {
    return nodes.map((node, index) => {

        switch (node.type) {

            case "text":
                return node.text;

            case "bold":
                return (
                    <strong key={index} className="msg-bold">
                        {renderInline(node.children)}
                    </strong>
                );

            case "italic":
                return (
                    <em key={index} className="msg-italic">
                        {renderInline(node.children)}
                    </em>
                );

            case "underline":
                return (
                    <u key={index} className="msg-underline">
                        {renderInline(node.children)}
                    </u>
                );

            case "strikethrough":
                return (
                    <del key={index} className="msg-strikethrough">
                        {renderInline(node.children)}
                    </del>
                );

            case "link":
                return (
                    <a
                        href={node.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="msg-link"
                    >
                        {renderInline(node.children)}
                    </a>
                );

            case "code":
                return (
                    <code key={index} className="msg-code">
                        {node.text}
                    </code>
                );
        }

    });
}