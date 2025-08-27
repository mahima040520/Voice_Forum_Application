











// import React, { useState, useEffect } from "react";
// import axios from "axios";

// export default function Dashboard({ onIssueClick }) {
//   const [activeTab, setActiveTab] = useState("list");
//   const [reports, setReports] = useState([]); 
//   const [stats, setStats] = useState({
//     newIssues: 0,
//     inReview: 0,
//     resolved: 0,
//     total: 0,
//   });

//   // 🔹 Dashboard stats fetch
//   const fetchStats = async () => {
//     try {
//       const res = await axios.get("/api/complaints/stats");
//       setStats(res.data || {});
//     } catch (err) {
//       console.error("Failed to fetch stats:", err);
//     }
//   };

//   // 🔹 Issues list fetch
//   const fetchReports = async () => {
//     try {
//       const res = await axios.get("/api/complaints");
//       // ensure array
//       if (Array.isArray(res.data)) {
//         setReports(res.data);
//       } else if (res.data?.complaints) {
//         setReports(res.data.complaints); // in case API returns { complaints: [...] }
//       } else {
//         setReports([]);
//       }
//     } catch (err) {
//       console.error("Failed to fetch issues:", err);
//       setReports([]);
//     }
//   };

//   useEffect(() => {
//     fetchStats();
//     fetchReports();
//   }, []);

//   return (
//     <div className="p-6">
//       {/* 🔹 Top Stats Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//         <div className="bg-white shadow rounded-2xl p-6">
//           <h3 className="text-gray-500 text-sm">New Issues</h3>
//           <p className="text-3xl font-bold text-blue-600">{stats.newIssues}</p>
//         </div>
//         <div className="bg-white shadow rounded-2xl p-6">
//           <h3 className="text-gray-500 text-sm">In Review</h3>
//           <p className="text-3xl font-bold text-yellow-500">{stats.inReview}</p>
//         </div>
//         <div className="bg-white shadow rounded-2xl p-6">
//           <h3 className="text-gray-500 text-sm">Resolved Issues</h3>
//           <p className="text-3xl font-bold text-green-600">{stats.resolved}</p>
//         </div>
//         <div className="bg-white shadow rounded-2xl p-6">
//           <h3 className="text-gray-500 text-sm">Total Issues</h3>
//           <p className="text-3xl font-bold text-purple-600">{stats.total}</p>
//         </div>
//       </div>

//       {/* 🔹 Tabs */}
//       <div className="flex gap-4 mb-6">
//         <button
//           onClick={() => setActiveTab("list")}
//           className={`px-4 py-2 rounded-lg ${
//             activeTab === "list"
//               ? "bg-blue-600 text-white"
//               : "bg-gray-200 text-gray-800"
//           }`}
//         >
//           List View
//         </button>
//         <button
//           onClick={() => setActiveTab("map")}
//           className={`px-4 py-2 rounded-lg ${
//             activeTab === "map"
//               ? "bg-blue-600 text-white"
//               : "bg-gray-200 text-gray-800"
//           }`}
//         >
//           Map View
//         </button>
//       </div>

//       {/* 🔹 Content */}
//       {activeTab === "list" ? (
//         <div className="overflow-x-auto rounded-xl shadow bg-white">
//           <table className="w-full text-left">
//             <thead className="bg-gray-100 text-gray-700">
//               <tr>
//                 <th className="px-4 py-2">ID</th>
//                 <th className="px-4 py-2">Date Reported</th>
//                 <th className="px-4 py-2">Name</th>
//                 <th className="px-4 py-2">Phone</th>
//                 <th className="px-4 py-2">Location</th>
//                 <th className="px-4 py-2">Issue</th>
//                 <th className="px-4 py-2">Severity</th>
//                 <th className="px-4 py-2">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {reports.length > 0 ? (
//                 reports.map((r) => (
//                   <tr
//                     key={r._id || r.id}
//                     className="border-t hover:bg-gray-50 cursor-pointer"
//                     onClick={() => onIssueClick(r)}
//                   >
//                     <td className="px-4 py-2">{r.id || r._id}</td>
//                     <td className="px-4 py-2">
//                       <button className="bg-blue-100 text-blue-700 px-3 py-1 rounded text-sm">
//                         {r.createdAt ? r.createdAt.slice(0, 10) : "-"}
//                       </button>
//                     </td>
//                     <td className="px-4 py-2">{r.title || "-"}</td>
//                     <td className="px-4 py-2">{r.contactNumber || "-"}</td>
//                    <td className="px-4 py-2">
//                        {r.latitude && r.longitude? `${r.latitude}, ${r.longitude}`: "-"}
//                    </td>
                   
//                    <td className="px-4 py-2">{r.category}</td>

//                     <td className="px-4 py-2">
//                       <span
//                         className={`px-2 py-1 rounded text-sm ${
//                           r.severity === "High"
//                             ? "bg-red-200 text-red-700"
//                             : r.severity === "Medium"
//                             ? "bg-yellow-200 text-yellow-700"
//                             : "bg-green-200 text-green-700"
//                         }`}
//                       >
//                         {r.severity || "Low"}
//                       </span>
//                     </td>
//                     <td className="px-4 py-2">
//                       <span
//                         className={`px-2 py-1 rounded text-sm ${
//                           r.status === "New"
//                             ? "bg-gray-200 text-gray-700"
//                             : r.status === "In Review"
//                             ? "bg-blue-200 text-blue-700"
//                             : "bg-green-200 text-green-700"
//                         }`}
//                       >
//                         {r.status || "Resolved"}
//                       </span>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="8" className="text-center py-6 text-gray-500">
//                     No issues found 🚫
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       ) : (
//         <div className="h-64 flex items-center justify-center bg-gray-100 rounded-xl shadow">
//           <p className="text-gray-500">🗺️ Map view coming soon...</p>
//         </div>
//       )}
//     </div>
//   );
// }




import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Dashboard({ onIssueClick }) {
  const [activeTab, setActiveTab] = useState("list");
  const [reports, setReports] = useState([]); 

  // 🔹 Issues list fetch
  const fetchReports = async () => {
    try {
      const res = await axios.get("/api/complaints");
      // ensure array
      if (Array.isArray(res.data)) {
        setReports(res.data);
      } else if (res.data?.complaints) {
        setReports(res.data.complaints); // in case API returns { complaints: [...] }
      } else {
        setReports([]);
      }
    } catch (err) {
      console.error("Failed to fetch issues:", err);
      setReports([]);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  return (
    <div className="p-6">
      {/* 🔹 Tabs */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setActiveTab("list")}
          className={`px-4 py-2 rounded-lg ${
            activeTab === "list"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-800"
          }`}
        >
          List View
        </button>
        <button
          onClick={() => setActiveTab("map")}
          className={`px-4 py-2 rounded-lg ${
            activeTab === "map"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-800"
          }`}
        >
           Map View
        </button> 
      </div>

      {/* 🔹 Content */}
      {activeTab === "list" ? (
        <div className="overflow-x-auto rounded-xl shadow bg-white">
          <table className="w-full text-left">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-2">ID</th>
                <th className="px-4 py-2">Date Reported</th>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Phone</th>
                <th className="px-4 py-2">Location</th>
                <th className="px-4 py-2">Issue</th>
                <th className="px-4 py-2">Severity</th>
                <th className="px-4 py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {reports.length > 0 ? (
                reports.map((r) => (
                  <tr
                    key={r._id || r.id}
                    className="border-t hover:bg-gray-50 cursor-pointer"
                    onClick={() => onIssueClick(r)}
                  >
                    <td className="px-4 py-2">{r.id || r._id}</td>
                    <td className="px-4 py-2">
                      <button className="bg-blue-100 text-blue-700 px-3 py-1 rounded text-sm">
                        {r.createdAt ? r.createdAt.slice(0, 10) : "-"}
                      </button>
                    </td>
                    <td className="px-4 py-2">{r.title || "-"}</td>
                    <td className="px-4 py-2">{r.contactNumber || "-"}</td>
                    <td className="px-4 py-2">
                      {r.latitude && r.longitude
                        ? `${r.latitude}, ${r.longitude}`
                        : "-"}
                    </td>
                    <td className="px-4 py-2">{r.category}</td>
                    <td className="px-4 py-2">
                      <span
                        className={`px-2 py-1 rounded text-sm ${
                          r.severity === "High"
                            ? "bg-red-200 text-red-700"
                            : r.severity === "Medium"
                            ? "bg-yellow-200 text-yellow-700"
                            : "bg-green-200 text-green-700"
                        }`}
                      >
                        {r.severity || "Low"}
                      </span>
                    </td>
                    <td className="px-4 py-2">
                      <span
                        className={`px-2 py-1 rounded text-sm ${
                          r.status === "New"
                            ? "bg-gray-200 text-gray-700"
                            : r.status === "In Review"
                            ? "bg-blue-200 text-blue-700"
                            : "bg-green-200 text-green-700"
                        }`}
                      >
                        {r.status || "Resolved"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center py-6 text-gray-500">
                    No issues found 🚫
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="h-64 flex items-center justify-center bg-gray-100 rounded-xl shadow">
          <p className="text-gray-500">🗺️ Map view coming soon...</p>
        </div>
      )}
    </div>
  );
}
