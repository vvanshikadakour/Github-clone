import React from "react";
import RepositoryCard from "./RepositoryCard";

// Dummy data for user repositories
const userRepos = [
  { 
    name: "github-clone", 
    description: "Pro-level GitHub clone UI", 
    stars: 200, forks: 50, language: "React", updated: "1 day ago" 
  },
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
];

const Profile = () => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow space-y-6">
      {/* User header */}
      <div className="flex items-center gap-6">
        <img
          src="https://avatars.githubusercontent.com/u/9919?s=200&v=4"
          alt="profile"
          className="w-24 h-24 rounded-full hover:scale-110 transition-transform"
        />
        <div>
          <h2 className="font-bold text-2xl">Vanshika Dakour</h2>
          <p className="text-gray-600 dark:text-gray-300">@vanshika</p>
          <p className="mt-2 text-gray-700 dark:text-gray-300">
            Full Stack Developer | React, JavaScript, Tailwind CSS
          </p>
        </div>
      </div>

      {/* Followers / Following */}
      <div className="flex gap-8 text-gray-700 dark:text-gray-300 font-semibold">
        <div>12 Repositories</div>
        <div>34 Followers</div>
        <div>27 Following</div>
      </div>

      {/* User repositories */}
      <div>
        <h3 className="font-bold text-xl mb-4">Repositories</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userRepos.map((repo, idx) => (
            <RepositoryCard key={idx} repo={repo} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
