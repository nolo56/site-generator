import React, { useState } from "react";
import { LLMService } from "../llm/LLMService";

interface ChatInterfaceProps {
  theme: string;
  onGeneration: (data: { html: string; css: string }) => void;
}

const llm = new LLMService();

const ChatInterface: React.FC<ChatInterfaceProps> = ({ onGeneration, theme }) => {
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([
    { role: "system", content: "Décris le site que tu veux générer." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    const response = await llm.generateResponse(newMessages);
    setMessages([...newMessages, { role: "assistant", content: response.text }]);
    if (response.html && response.css) {
      onGeneration({ html: response.html, css: response.css });
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-full">
      <div className={theme === "dark" ? "dark bg-gray-900 text-white flex-1 overflow-y-auto p-4 space-y-2" : "flex-1 overflow-y-auto p-4 space-y-2"}>
        {messages.map((msg, i) => (
          <div key={i} className={msg.role === "user" ? "text-right" : "text-left"}>
            <span className={msg.role === "user" ? "px-2 py-1 rounded" : "bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-black"}>
              {msg.content}
            </span>
          </div>
        ))}
        {loading && <div className="italic text-gray-400">Le LLM réfléchit…</div>}
      </div>
      <form
        className={theme === "dark" ? "dark bg-gray-900 text-white p-2 border-t border-gray-200 dark:border-gray-700 flex": "p-2 border-t border-gray-200 flex"}
        onSubmit={e => {
          e.preventDefault();
          sendMessage();
        }}
      >
        <input
          className="flex-1 rounded border px-2 py-1 mr-2 dark:bg-gray-800 dark:border-gray-600"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Décris ton site…"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-1 rounded" disabled={loading}>
          Envoyer
        </button>
      </form>
    </div>
  );
};

export default ChatInterface;