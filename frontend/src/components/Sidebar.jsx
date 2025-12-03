import React from "react";

const Sidebar = ({ setPage }) => {
  const menuItems = [
    { name: "Home", page: "home" },
    { name: "Repositories", page: "repo" },
    { name: "Profile", page: "profile" },
  ];

  return (
    <aside className="w-64 bg-gray-200 dark:bg-githubDark p-6 flex flex-col gap-6">
      <h2 className="font-bold text-2xl mb-6">GitHub</h2>
      {menuItems.map((item, idx) => (
        <button
          key={idx}
          onClick={() => setPage(item.page)}
          className="text-left px-3 py-2 rounded hover:bg-gray-300 dark:hover:bg-gray-700 transition font-semibold"
        >
          {item.name}
        </button>
      ))}
    </aside>
  );
};

export default Sidebar;
