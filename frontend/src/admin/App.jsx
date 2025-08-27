


import React, { useState, useEffect } from "react";
import Dashboard from "./components/Dashboard";
import IssueDetails from "./components/IssueDetails";
import Login from "./components/Login";

export default function App() {
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user already stored in localStorage
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  // 🔹 Logout function
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setSelectedIssue(null);
  };

  // 🔹 Case 1: User not logged in → Show Login form
  if (!user) {
    return <Login onLogin={setUser} />;
  }

  // 🔹 Case 2: Logged in but not admin → Show Access Denied
  if (user.role !== "admin") {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-xl text-red-600"> Access Denied: Admins only</p>
      </div>
    );
  }

  // 🔹 Case 3: Logged in as admin → Show Dashboard / IssueDetails with Logout
  return (
    <div className="min-h-screen bg-gray-50">
      {/* 🔹 Logout button top-right */}
      <div className="flex justify-end p-4">
        <button 
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>

      {selectedIssue ? (
        <IssueDetails
          issue={selectedIssue}
          onBack={() => setSelectedIssue(null)}
        />
      ) : (
        <Dashboard onIssueClick={setSelectedIssue} />
      )}
    </div>
  );
}
