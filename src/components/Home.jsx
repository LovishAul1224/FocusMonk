// src/pages/Home.jsx

import React from "react";

const Home = ({ darkMode, setDarkMode, handleLogin }) => {
  return (
    <main
      className="relative min-h-screen transition-colors duration-300 
      bg-white text-black 
      dark:bg-black dark:text-white 
      flex items-center justify-center"
    >
      <div className="absolute top-6 right-6">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-2 rounded-full bg-gray-200 dark:bg-gray-700 transition"
        >
          {darkMode ? "🌙" : "☀️"}
        </button>
      </div>

      <section className="text-center px-6">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-wide">
          🧿 FOCUS MONK
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
          Eliminate distractions. Deep work. Monk mode activated.
        </p>

        <button
          onClick={handleLogin}
          className="mt-8 px-6 py-3 
          bg-black text-white 
          dark:bg-white dark:text-black
          border border-black dark:border-white
          rounded-xl font-semibold
          hover:scale-105 
          hover:bg-gray-800 dark:hover:bg-gray-200
          transition-all duration-300"
        >
          Enter Focus Mode
        </button>
      </section>
    </main>
  );
};

export default Home;