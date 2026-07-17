import { useState } from "react";
import { X, Send, Loader2 } from "lucide-react";
import axios from "axios";

const CHAT_API = import.meta.env.VITE_CHAT_API_URL || "/chat";

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [buttons, setButtons] = useState([]);
  const [sessionId, setSessionId] = useState(null);
  const [inputEnabled, setInputEnabled] = useState(true);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleApiError = () => {
    setError("Chat is temporarily unavailable. Please try again or contact us at hrd@spineor.com.");
    setLoading(false);
  };

  const startChat = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.post(CHAT_API, {}, { timeout: 15000 });
      const data = res.data;
      setSessionId(data.session_id);
      setMessages([{ sender: "bot", text: data.reply }]);
      setButtons(data.buttons || []);
      setInputEnabled(data.input_enabled ?? true);
    } catch {
      handleApiError();
      setMessages([
        {
          sender: "bot",
          text: "Hello! I'm RI-Bot. The chat service is starting up — please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleButtonClick = async (btn) => {
    setMessages((prev) => [...prev, { sender: "user", text: btn.label }]);
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(
        CHAT_API,
        { session_id: sessionId, action_id: btn.id },
        { timeout: 15000 },
      );
      const data = res.data;
      setMessages((prev) => [...prev, { sender: "bot", text: data.reply }]);
      setButtons(data.buttons || []);
      setInputEnabled(data.input_enabled ?? true);
    } catch {
      handleApiError();
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!message.trim() || loading) return;

    const userMsg = message.trim();
    setMessages((prev) => [...prev, { sender: "user", text: userMsg }]);
    setMessage("");
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(
        CHAT_API,
        { session_id: sessionId, message: userMsg },
        { timeout: 15000 },
      );
      const data = res.data;
      setMessages((prev) => [...prev, { sender: "bot", text: data.reply }]);
      setButtons(data.buttons || []);
      setInputEnabled(data.input_enabled ?? true);
    } catch {
      handleApiError();
    } finally {
      setLoading(false);
    }
  };

  const openChat = () => {
    setOpen(true);
    if (!sessionId && messages.length === 0) {
      startChat();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] text-gray-900">
      {!open && (
        <button
          type="button"
          onClick={openChat}
          aria-label="Open chat"
          className="bg-[#194a89] cursor-pointer text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:bg-[#0f1941] transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 26 26" fill="none">
            <path fillRule="evenodd" clipRule="evenodd" d="M21.5031 17.7623C22.2939 16.354 22.75 14.7312 22.75 13C22.75 7.61475 18.3853 3.25 13 3.25C7.61475 3.25 3.25 7.61475 3.25 13C3.25 18.3853 7.61475 22.75 13 22.75C14.7312 22.75 16.354 22.2939 17.7623 21.5031L22.75 22.75L21.5031 17.7623Z" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      )}

      {open && (
        <div className="w-[340px] bg-white text-gray-900 rounded-xl border border-gray-200 shadow-2xl overflow-hidden">
          <div className="bg-[#184a88] text-white flex justify-between items-center px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="bg-white text-blue-600 rounded-full w-8 h-8 flex items-center justify-center">
                🤖
              </div>
              <span className="font-semibold">RI-Bot</span>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="text-white" aria-label="Close chat">
              <X size={18} />
            </button>
          </div>

          <div className="p-4 bg-gray-100 min-h-[260px] max-h-[360px] space-y-2 overflow-y-auto text-gray-900">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`py-1 px-3 rounded-full text-sm w-fit max-w-[85%] ${
                  msg.sender === "user"
                    ? "bg-[#184a88] text-white ml-auto"
                    : "bg-[#F2F7FB] text-gray-900"
                }`}
              >
                {msg.text}
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Loader2 size={14} className="animate-spin" />
                <span>Typing...</span>
              </div>
            )}

            {error && <p className="text-xs text-red-600">{error}</p>}

            {buttons.length > 0 && !loading && (
              <div className="flex flex-wrap gap-2 mt-2">
                {buttons.map((btn) => (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => handleButtonClick(btn)}
                    className="border border-gray-300 bg-white text-gray-900 px-3 py-1 rounded-full text-sm hover:bg-gray-200"
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {inputEnabled && (
            <div className="p-3 border-t border-gray-200 bg-white flex gap-2 text-gray-900">
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") sendMessage();
                }}
                placeholder="Type message..."
                disabled={loading}
                className="flex-1 bg-[#F3F6F6] text-gray-900 placeholder:text-gray-500 rounded-full px-4 py-2.5 text-sm outline-none disabled:opacity-60"
              />
              <button
                type="button"
                onClick={sendMessage}
                disabled={loading || !message.trim()}
                className="bg-[#184a88] cursor-pointer w-[40px] flex items-center justify-center text-white p-2.5 rounded-full disabled:opacity-50"
                aria-label="Send message"
              >
                <Send size={16} />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
