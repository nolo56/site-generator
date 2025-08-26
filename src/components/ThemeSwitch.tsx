import React from "react";

const ThemeSwitch: React.FC<{ theme: string; setTheme: (t: "light" | "dark") => void }> = ({
  theme,
  setTheme,
}) => (
  <button
    className="px-3 py-1 rounded border dark:border-gray-600"
    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
  >
    {theme === "dark" ? "Mode clair" : "Mode sombre"}
  </button>
);

export default ThemeSwitch;