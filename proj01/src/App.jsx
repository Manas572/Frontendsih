import { useState } from "react";

import Header from "./Components/Header/Header";
import Sidebar from "./Components/Sidebar/Sidebar";
import PromptBox from "./Components/PromptBox/PromptBox";
import Msg from "./Components/Msg/Msg";

function App() {
  const [userMessage, setUserMessage] = useState(""); // message from user

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <div className="flex flex-1 flex-wrap">
        <Sidebar />
        <div className="flex flex-1 flex-col items-center overflow-y-auto">
          {/* Pass userMessage down to Msg */}
          <Msg userMessage={userMessage} />
        </div>
      </div>

      {/* Pass setUserMessage down to PromptBox */}
      <PromptBox onSend={setUserMessage} />
    </div>
  );
}

export default App;
