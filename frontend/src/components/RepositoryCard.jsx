import React from "react";

const RepositoryCard = ({ repo }) => {
  return (
    <div className="p-5 rounded-lg shadow hover:shadow-lg hover:scale-105 transition-transform bg-white dark:bg-gray-800 cursor-pointer">
      <h3 className="font-bold text-lg mb-1">{repo.name}</h3>
      <p className="text-gray-600 dark:text-gray-300 mb-3">{repo.description}</p>
      <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
        <span>⭐ {repo.stars}</span>
        <span>🍴 {repo.forks}</span>
        <span>📝 {repo.language}</span>
        <span>⏱ {repo.updated}</span>
      </div>
    </div>
  );
};

export default RepositoryCard;
