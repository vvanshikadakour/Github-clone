import React from "react";
import RepositoryCard from "./RepositoryCard";

// Dummy repo data with GitHub-style info
const dummyRepos = [
  { 
    name: "react-clone", 
    description: "A React GitHub clone project", 
    stars: 120, forks: 30, language: "JavaScript", updated: "2 days ago" 
  },
  { 
    name: "tailwind-ui", 
    description: "Tailwind components clone", 
    stars: 95, forks: 15, language: "CSS", updated: "5 hours ago" 
  },
  { 
    name: "github-clone", 
    description: "Pro-level GitHub clone UI", 
    stars: 200, forks: 50, language: "React", updated: "1 day ago" 
  },
];

const RepositoryList = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {dummyRepos.map((repo, idx) => (
        <RepositoryCard key={idx} repo={repo} />
      ))}
    </div>
  );
};

export default RepositoryList;
