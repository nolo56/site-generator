import React from "react";

const DownloadButton: React.FC<{ html: string; css: string }> = ({ html, css }) => {
  const download = () => {
    const zip = [
      {
        name: "index.html",
        content: html.replace(
          "</head>",
          `<link rel="stylesheet" href="style.css"></head>`
        ),
      },
      { name: "style.css", content: css },
    ];
    zip.forEach(file => {
      const blob = new Blob([file.content], { type: "text/plain" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = file.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
  };

  return (
    <button
      className="bg-green-600 text-white px-4 py-1 rounded ml-2"
      onClick={download}
      disabled={!html}
    >
      Télécharger
    </button>
  );
};

export default DownloadButton;