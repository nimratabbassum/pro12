// src/app/page.tsx

import React from "react";

const Home = () => {
  return (
    <main className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-600 text-white flex flex-col p-6 space-y-6">
        <h1 className="text-2xl font-bold">My App</h1>
        <nav className="flex flex-col space-y-4">
          <a href="/" className="hover:text-yellow-300">🏠 Home</a>
          <a href="/about" className="hover:text-yellow-300">ℹ️ About</a>
          <a href="/contact" className="hover:text-yellow-300">📞 Contact</a>
        </nav>
      </aside>

      {/* Content Area */}
      <section className="flex-1 p-10">
        <h2 className="text-4xl font-extrabold text-gray-800 mb-6">
          Welcome to the Dashboard 🎉
        </h2>
        <p className="text-gray-600 text-lg max-w-2xl">
          Ye Next.js + Tailwind CSS ka **7th design** hai jo rafce style
          component mein likha gaya hai. Isme ek sidebar navigation aur
          content area included hai.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <div className="bg-white p-6 rounded-xl shadow hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">📊 Analytics</h3>
            <p className="text-gray-600">Track your progress and performance.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">🛒 Orders</h3>
            <p className="text-gray-600">Manage and view your latest orders.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">⚙️ Settings</h3>
            <p className="text-gray-600">Customize your preferences easily.</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
