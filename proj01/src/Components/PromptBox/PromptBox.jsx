import React, { useState } from "react";
import { Mic, Send } from "lucide-react";

const PromptBox = ({ onSend }) => {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    onSend(input); // send message to parent
    setInput(""); // clear input
  };

  return (
    <div className="fixed bottom-0 left-0 w-full px-4 pb-4">
      <div className="flex justify-center">
        <div className="flex items-center w-full max-w-2xl bg-white border border-gray-300 rounded-2xl shadow-md px-3 py-2 space-x-2">
          <input
            type="text"
            name="chatbox"
            id="chatbox"
            placeholder="Type here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button className="p-2 rounded-full hover:bg-blue-100 transition">
            <Mic className="w-5 h-5 text-gray-600" />
          </button>
          <button
            onClick={handleSend}
            className="p-2 rounded-full hover:bg-green-100 transition"
          >
            <Send className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromptBox;
