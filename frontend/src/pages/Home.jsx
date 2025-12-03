import React from "react";
import RepositoryList from "../components/RepositoryList";

const Home = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Repositories</h2>
      <RepositoryList />
    </div>
  );
};

export default Home;
