import React, { useState } from "react";
import ChatInterface from "./components/ChatInterface";
import CodeDisplay from "./components/CodeDisplay";
import ThemeSwitch from "./components/ThemeSwitch";
import DownloadButton from "./components/DownloadButton";

const App: React.FC = () => {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [generated, setGenerated] = useState<{ html: string; css: string }>({
    html: "",
    css: "",
  });

  return (
    <div className={theme === "dark" ? "dark bg-gray-900 text-white" : ""}>
      <div className="flex h-screen">
        <aside className="w-1/3 min-w-[320px] border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <ChatInterface theme={theme} onGeneration={setGenerated} />
        </aside>
        <main className="flex-1 flex flex-col">
          <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
            <ThemeSwitch theme={theme} setTheme={setTheme} />
            <DownloadButton html={generated.html} css={generated.css} />
          </div>
          <CodeDisplay html={generated.html} css={generated.css} />
        </main>
      </div>
    </div>
  );
};

export default App;