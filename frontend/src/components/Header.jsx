import React from "react";
import DarkModeToggle from "./DarkModeToggle";

const Header = ({ darkMode, setDarkMode }) => {
  return (
    <header className="flex items-center justify-between p-4 bg-gray-100 dark:bg-githubDark shadow">
      <h1 className="font-bold text-xl">GitHub Clone</h1>
      <div className="flex items-center gap-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search repositories..."
            className="pl-10 pr-3 py-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-githubBlue"
          />
          <span className="absolute left-3 top-2.5 text-gray-400 dark:text-gray-300">
            🔍
          </span>
        </div>
        <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
        <img
          src="https://avatars.githubusercontent.com/u/9919?s=200&v=4"
          alt="profile"
          className="w-10 h-10 rounded-full hover:scale-110 transition-transform cursor-pointer"
        />
      </div>
    </header>
  );
};

export default Header;
