import React from "react";

const dummyFiles = [
  "README.md",
  "index.html",
  "App.jsx",
  "styles.css",
  "package.json",
];

const RepoDetails = () => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow space-y-4">
      <h3 className="font-bold text-xl mb-2">github-clone</h3>
      <p className="text-gray-700 dark:text-gray-300">
        This is a pro-level GitHub clone project built with React and Tailwind CSS. It includes dark/light mode, responsive UI, and animations.
      </p>

      <h4 className="font-semibold text-lg">Files:</h4>
      <ul className="list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300">
        {dummyFiles.map((file, idx) => (
          <li key={idx} className="hover:text-githubBlue cursor-pointer transition-colors">
            {file}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RepoDetails;
