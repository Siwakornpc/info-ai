import MessageContent from "./MessageContent";

type Props = {
  role: "user" | "assistant";
  children: React.ReactNode;
};

export default function Message({ role, children }: Props) {
  return (
    <div className={`msg ${role}`}>
      <div
        className={`bubble chat-bubble ${
          role === "user" ? "bg-us" : "bg-them"
        }`}
      >
        <MessageContent text={String(children)} />
      </div>
    </div>
  );
}