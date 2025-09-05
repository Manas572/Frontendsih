import React, { useState, useEffect } from "react";
import { BotMessageSquare, CircleUserRound } from "lucide-react";

function Msg({ userMessage }) {
  const [greet, setGreet] = useState(true);
  const [sentMessage, setSentMessage] = useState("");
  const [botMessage, setBotMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const dummyResponses = [
    "Work is going on 🚧",
    "Backend team is still cooking 🍳",
    "Stay tuned! Coming soon ⏳",
    "This is a placeholder response..."
  ];

  // whenever userMessage changes, trigger bot response
  useEffect(() => {
    if (userMessage) {
      setGreet(false);
      setSentMessage(userMessage);
      setLoading(true);
      setBotMessage("");

      setTimeout(() => {
        const randomReply =
          dummyResponses[Math.floor(Math.random() * dummyResponses.length)];
        setLoading(false);
        setBotMessage(randomReply);
      }, 2000);
    }
  }, [userMessage]);

  return (
    <div className="flex flex-col mt-10 w-full px-4">
      {greet && (
        <div className="mt-[50px] mb-0 text-[56px] text-[#c4c7c5] font-medium p-5 text-center">
          <span className="bg-gradient-to-r from-[#4b90ff] to-[#ff5546] bg-clip-text text-transparent inline-block">
            NAMASTE
          </span>
          <br />
          <p>How Can I Help You Today?</p>
        </div>
      )}

      {/* User Message (Right) */}
      {sentMessage && (
        <div className="flex justify-end mt-6">
          <div className="flex items-center gap-2 max-w-lg">
            <div className="p-3 rounded-lg bg-violet-100 text-gray-800">
              {sentMessage}
            </div>
            <CircleUserRound className="text-violet-600" />
          </div>
        </div>
      )}

      {/* Loading (Bot typing) */}
      {loading && (
        <div className="flex justify-start mt-4">
          <div className="flex items-center gap-2 max-w-lg">
            <BotMessageSquare className="text-green-600" />
            <div className="p-3 rounded-lg bg-gray-200 text-gray-700">
              <div className="flex space-x-1 typing-dots">
                <span className="animate-bounce">.</span>
                <span className="animate-bounce delay-200">.</span>
                <span className="animate-bounce delay-400">.</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bot Message (Left) */}
      {botMessage && (
        <div className="flex justify-start mt-4">
          <div className="flex items-center gap-2 max-w-lg">
            <BotMessageSquare className="text-green-600" />
            <div className="p-3 rounded-lg bg-green-100 text-gray-800">
              {botMessage}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Msg;
