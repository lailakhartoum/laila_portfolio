
import { useState } from "react";

function LIAChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Bonjour ! Je suis LIA, l’assistante intelligente du portfolio de Laila Khartoum. Je suis là pour vous faire découvrir son parcours, ses compétences et ses projets. Que souhaitez-vous découvrir aujourd’hui ? ",
    },
  ]);

  const sendMessage = async (e) => {
    e.preventDefault();

    const text = message.trim();
    if (!text || loading) return;

    // Keep previous conversation messages
    const conversationHistory = messages.slice(-12);

    setMessages((prev) => [
      ...prev,
      { role: "user", content: text },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        "/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: text,
            history: conversationHistory,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
        },
      ]);
    } catch (error) {
        console.error("LIA Error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Désolée ! Je n’ai pas pu me connecter pour le moment. Veuillez réessayer.",
        },
      ]);

      console.error("LIA error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">

      {isOpen && (
        <div className="mb-4 flex h-[480px] w-[350px] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-2xl border border-purple-500/30 bg-[#17121f] shadow-2xl shadow-purple-900/30">

          {/* Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-purple-700 to-violet-600 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-2xl">
                ✧ ASSISTANT IA KHARTOUM
              </div>

              <div>
                <h3 className="font-bold text-white">
                  LIA Assistant - Portfolio Laila
                </h3>
                <p className="text-xs text-purple-100">
                        EN LIGNE • ASSISTANT IA                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-xl text-white hover:text-purple-200"
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl p-3 text-sm ${
                  msg.role === "user"
                    ? "self-end rounded-br-sm bg-purple-600 text-white"
                    : "self-start rounded-bl-sm bg-[#292231] text-gray-100"
                }`}
              >
                {msg.content}
              </div>
            ))}

            {loading && (
              <div className="self-start rounded-2xl bg-[#292231] p-3 text-sm text-purple-300">
                LIA réfléchit...
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={sendMessage}
            className="flex items-center gap-2 border-t border-white/10 p-3"
          >
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Écrivez votre message..."
              disabled={loading}
              className="min-w-0 flex-1 rounded-full border border-purple-500/30 bg-[#292231] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-400 focus:border-purple-500"
            />

            <button
              type="submit"
              disabled={loading || !message.trim()}
              className="rounded-full bg-purple-600 px-4 py-3 text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Send message"
            >
              ➤
            </button>
          </form>
        </div>
      )}

      {/* Floating Button */}
      <div className="flex justify-end">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-violet-500 text-3xl text-white shadow-lg shadow-purple-900/40 transition duration-300 hover:scale-110"
          aria-label="Open LIA chatbot"
        >
          {isOpen ? "✕" : "✧"}
        </button>
      </div>

    </div>
  );
}

export default LIAChatbot;
