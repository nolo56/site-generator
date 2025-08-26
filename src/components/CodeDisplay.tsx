import React, { useState } from "react";

interface CodeDisplayProps {
  html: string;
  css: string;
}

const CodeDisplay: React.FC<CodeDisplayProps> = ({ html, css }) => {
  const [showCode, setShowCode] = useState(true);
  const [theme] = useState<"light" | "dark">("light");

  return (
    <div className="flex-1 flex flex-col md:flex-row h-full min-h-0">
      <div className={`p-4 flex flex-1 flex-col ${showCode ? "w-full md:w-1/2" : "w-full"} min-h-0`}>
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-bold">Aperçu</h2>
          <button
            className="text-xs text-black px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
            onClick={() => setShowCode((v) => !v)}
          >
            {showCode ? "Masquer le code" : "Afficher le code"}
          </button>
        </div>
        <div className="flex-1 min-h-0">
          <iframe
            title="preview"
            className="w-full h-full border rounded bg-white flex-1 overflow-auto"
            style={{ minHeight: 0, height: "100%" }}
            srcDoc={`<style>${css}</style>${html}`}
          />
        </div>
      </div>
      {showCode && (
        <div className="w-full md:w-1/2 p-4 flex flex-col min-h-0">
          <h2 className="font-bold mb-2">Code HTML</h2>
          <pre className="bg-gray-100 dark:bg-gray-800 p-2 rounded overflow-x-auto text-xs flex-1 min-h-0">{html}</pre>
          <h2 className="font-bold mt-4 mb-2">Code CSS</h2>
          <pre className="bg-gray-100 dark:bg-gray-800 p-2 rounded overflow-x-auto text-xs flex-1 min-h-0">{css}</pre>
        </div>
      )}
    </div>
  );
};

export default CodeDisplay;