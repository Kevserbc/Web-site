"use client";
import React, { useState } from "react";
import { MessageCircle, X } from "lucide-react";

export default function ChatBubble() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Merhaba! Size nasıl yardımcı olabilirim?" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, { from: "user", text: input }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: "Teşekkürler! En kısa sürede yanıt vereceğim." },
      ]);
    }, 800);
  };

  return (
    <>
      {/* Balon Butonu */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 transition"
      >
        {open ? <X size={24} /> : <MessageCircle size={28} />}
      </button>

      {/* Sohbet Kutusu */}
      {open && (
        <div className="fixed bottom-20 right-6 w-80 bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-200">
          <div className="bg-indigo-600 text-white p-3 font-semibold">
            Sohbet Asistanı
          </div>
          <div className="h-64 p-3 overflow-y-auto space-y-2 text-sm">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${
                  msg.from === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`p-2 rounded-xl max-w-[75%] ${
                    msg.from === "user"
                      ? "bg-indigo-500 text-white"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
          <div className="border-t p-2 flex">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Mesajınızı yazın..."
              className="flex-1 border rounded-lg px-3 py-1 text-sm focus:outline-none"
            />
            <button
              onClick={sendMessage}
              className="ml-2 bg-indigo-600 text-black px-3 py-1 rounded-lg hover:bg-indigo-700 transition text-sm"
            >
              Gönder
            </button>
          </div>
        </div>
      )}
    </>
  );
}
