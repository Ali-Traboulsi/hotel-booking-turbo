import type { ChatMessage } from "@repo/types";

interface ChatBubbleProps {
  message: ChatMessage;
}

function renderMarkdown(text: string): React.ReactNode[] {
  // Simple markdown: **bold**, split by newlines
  return text.split("\n").map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g).map((part, j) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={j} className="font-semibold">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
    return (
      <span key={i}>
        {i > 0 && <br />}
        {parts}
      </span>
    );
  });
}

export function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-3`}>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? "bg-blue-600 text-white rounded-br-md"
            : "bg-gray-100 text-gray-900 rounded-bl-md"
        }`}
      >
        {!isUser && (
          <span className="text-xs font-semibold text-blue-600 block mb-1">
            🤖 AI Concierge
          </span>
        )}
        <div className="whitespace-pre-wrap">
          {renderMarkdown(message.content)}
        </div>
      </div>
    </div>
  );
}
