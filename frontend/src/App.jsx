import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Home from "./pages/Home";
import Repository from "./pages/Repository";
import UserProfile from "./pages/UserProfile";

function App() {
  const [page, setPage] = useState("home");
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
  }, [darkMode]);

  const renderPage = () => {
    if (page === "home") return <Home />;
    if (page === "repo") return <Repository />;
    if (page === "profile") return <UserProfile />;
  };

  return (
    <div className="flex h-screen">
      <Sidebar setPage={setPage} />
      <div className="flex-1 flex flex-col">
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />
        <main className="p-6 overflow-auto">{renderPage()}</main>
      </div>
    </div>
  );
}

export default App;
