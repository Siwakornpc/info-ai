import type { MessageNode } from "@/lib/parser/types";
import { renderInline } from "./renderInline";
import CodeBlock from "./CodeBlock";

    export function renderBlocks(nodes: MessageNode[]) {
        return nodes.map((node, index) => {
            switch (node.type) {

                case "paragraph":
                    return (
                        <p key={index} className="msg-paragraph">
                            {renderInline(node.children)}
                        </p>
                    );

                case "header":
                    switch (node.level) {
                        case 1:
                            return <h1 key={index} className="msg-header msg-header-1">{renderInline(node.children)}</h1>;
                        case 2:
                            return <h2 key={index} className="msg-header msg-header-2">{renderInline(node.children)}</h2>;
                        case 3:
                            return <h3 key={index} className="msg-header msg-header-3">{renderInline(node.children)}</h3>;
                        case 4:
                            return <h4 key={index} className="msg-header msg-header-4">{renderInline(node.children)}</h4>;
                        case 5:
                            return <h5 key={index} className="msg-header msg-header-5">{renderInline(node.children)}</h5>;
                        default:
                            return <h6 key={index} className="msg-header msg-header-6">{renderInline(node.children)}</h6>;
                    }

                case "list":
                    return node.ordered ? (
                        <ol key={index} className="msg-list msg-list-ordered">
                            {node.items.map((item, i) => (
                                <li key={i}>
                                    {renderInline(item)}
                                </li>
                            ))}
                        </ol>
                    ) : (
                        <ul key={index} className="msg-list">
                            {node.items.map((item, i) => (
                                <li key={i}>
                                    {renderInline(item)}
                                </li>
                            ))}
                        </ul>
                    );

                case "block-quote":
                    return (
                        <div key={index} className="msg-quote">
                            {renderInline(node.children)}
                        </div>
                    );

                case "callout":
                    return (
                        <div
                            key={index}
                            className={`msg-callout msg-callout-${node.variant}`}
                        >
                            {renderBlocks(node.children)}
                        </div>
                    );

                case "source":
                    return (
                        <div
                            key={index}
                            className="msg-source"
                        >
                            <div className="msg-source-title">
                                แหล่งที่มา
                            </div>

                            {node.items.map((item, itemIndex) => (
                                <div
                                    key={itemIndex}
                                    className="msg-source-item"
                                >
                                    <a
                                        href={item.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="msg-link"
                                    >
                                        {renderInline(item.title)}
                                    </a>

                                    {item.description.length > 0 && (
                                        <p className="msg-source-description">
                                            {renderInline(item.description)}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    );

                case "code-block":
                    return (
                        <CodeBlock
                            key={index}
                            code={node.code}
                            language={node.language}
                        />
                    );

                case "horizontal-rule":
                    return (
                        <hr
                            key={index}
                            className="msg-horizontal-rule"
                        />
                    );
            }
        });
    }