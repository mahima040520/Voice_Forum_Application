






// src/components/IssueDetails.jsx
// import React, { useState } from "react";
// import axios from "axios";
// import Map from "./Map";

// export default function IssueDetails({ issue, onBack }) {
//   const [status, setStatus] = useState(issue?.status || "Pending");
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");

//   if (!issue) return <div>No Issue Selected</div>;

//   // 🔹 Update Status API call
//   const handleStatusUpdate = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.put(`/api/complaints/${issue._id}`, { status });
//       console.log("Updated issue:", res.data);
//       setMessage("Status updated successfully!");
//       setLoading(false);
//     } catch (err) {
//       console.error("Failed to update status:", err);
//       setMessage("Failed to update status.");
//       setLoading(false);
//     }
//   };

//   // 🔹 Send Notification API call (email/sms)
//   const handleSendNotification = async (type) => {
//     try {
//       setLoading(true);
//       await axios.post(`/api/complaints/${issue._id}/notify`, {
//         type,
//         email: type === "email" ? message.email : undefined,
//         subject: message.subject,
//         message: message.body,
//       });
//       setMessage(`Notification sent via ${type}`);
//       setLoading(false);
//     } catch (err) {
//       console.error("Failed to send notification:", err);
//       setMessage("Failed to send notification.");
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-6">
//       {/* Back Button */}
//       <button onClick={onBack} className="text-blue-600 hover:underline mb-4 flex items-center">
//         ← Back to Dashboard
//       </button>

//       {/* Title */}
//       <h2 className="text-2xl font-bold mb-2">Issue Details: #{issue._id}</h2>
//       <p className="text-gray-600 mb-6">View details and manage the reported issue</p>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {/* Left Side: Image */}
//         <div>
//           <img
//   src={issue.imageUrl} alt="Issue" className="rounded-lg w-full h-64 object-cover shadow-md"/>

//           <p className="text-sm text-gray-500 mt-2">Image 1 of 1</p>
//         </div>

//         {/* Right Side: Issue Details */}
//         <div className="bg-white rounded-xl shadow p-5">
//           <h3 className="font-semibold text-lg mb-4">Issue Details</h3>
//           <div className="space-y-2 text-sm">
//             <p><span className="font-medium">Issue ID:</span> {issue.id}</p>
//             <p><span className="font-medium">Category:</span> {issue.category}</p>
//             <p><span className="font-medium">Reported On:</span> {issue.createdAt}</p>
//             <p><span className="font-medium">Name:</span> {issue.title}</p>
//             <p><span className="font-medium">Phone:</span> {issue.contactNumber}</p>
//             <p><span className="font-medium">Location:</span> {issue.latitude}</p>
//             <p><span className="font-medium">Location:</span> {issue.longitude}</p>
//           </div>

//           {/* Update Status */}
//           <div className="mt-4">
//             <label className="block text-sm font-medium mb-1">Update Status</label>
//             <select
//               className="border rounded-lg p-2 w-full"
//               value={status}
//               onChange={(e) => setStatus(e.target.value)}
//             >
//               <option>Pending</option>
//               <option>In Progress</option>
//               <option>Resolved</option>
//             </select>
//             <button
//               onClick={handleStatusUpdate}
//               className="mt-2 px-4 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600"
//               disabled={loading}
//             >
//               {loading ? "Saving..." : "Save"}
//             </button>
//             {message && <p className="text-sm text-green-600 mt-1">{message}</p>}
//           </div>
//         </div>
//       </div>

//       {/* Location Map */}
//       <div className="mt-6 bg-white rounded-xl shadow p-5">
//         <h3 className="font-semibold text-lg mb-3">Location</h3>
//         <Map latitude={issue.latitude} longitude={issue.longitude} />

//       </div>

//       {/* Send Updates */}
//       <div className="mt-6 bg-white rounded-xl shadow p-5">
//         <h3 className="font-semibold text-lg mb-3">Send Updates & Notifications</h3>
//         <div className="flex space-x-4 mb-4">
//           <button
//             onClick={() => handleSendNotification("email")}
//             className="px-4 py-2 bg-blue-500 text-white rounded-lg"
//           >
//             Email
//           </button>
//           <button
//             onClick={() => handleSendNotification("sms")}
//             className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg"
//           >
//             SMS
//           </button>
//         </div>
//         <input
//           type="email"
//           placeholder="Type email"
//           className="border p-2 rounded-lg w-full mb-3"
//           onChange={(e) => setMessage({ ...message, email: e.target.value })}
//         />
//         <input
//           type="text"
//           placeholder="Subject"
//           className="border p-2 rounded-lg w-full mb-3"
//           onChange={(e) => setMessage({ ...message, subject: e.target.value })}
//         />
//         <textarea
//           placeholder="Message"
//           className="border p-2 rounded-lg w-full mb-3"
//           rows="3"
//           onChange={(e) => setMessage({ ...message, body: e.target.value })}
//         ></textarea>
//       </div>
//     </div>
//   );
// }







// import React, { useState } from "react";
// import axios from "axios";
// import Map from "./Map";

// export default function IssueDetails({ issue, onBack }) {
//   const [status, setStatus] = useState(issue?.status || "Pending");
//   const [loading, setLoading] = useState(false);

//   // 🔹 Notification Message State
//   const [message, setMessage] = useState({
//     email: "",
//     subject: "",
//     body: "",
//     info: ""
//   });

//   if (!issue) return <div>No Issue Selected</div>;

//   // 🔹 Update Status API call
//   const handleStatusUpdate = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.put(`/api/complaints/${issue.id}`, { status });
//       console.log("Updated issue:", res.data);
//       setMessage((prev) => ({ ...prev, info: "Status updated successfully!" }));
//     } catch (err) {
//       console.error("Failed to update status:", err);
//       setMessage((prev) => ({ ...prev, info: "Failed to update status." }));
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 🔹 Send Notification API call (email/sms)
//   const handleSendNotification = async (type) => {
//     try {
//       setLoading(true);
//       await axios.post(`/api/complaints/${issue._id}/notify`, {
//         type,
//         email: type === "email" ? message.email : undefined,
//         subject: message.subject,
//         message: message.body,
//       });
//       setMessage((prev) => ({ ...prev, info: `Notification sent via ${type}` }));
//     } catch (err) {
//       console.error("Failed to send notification:", err);
//       setMessage((prev) => ({ ...prev, info: "Failed to send notification." }));
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-6">
//       {/* Back Button */}
//       <button onClick={onBack} className="text-blue-600 hover:underline mb-4 flex items-center">
//         ← Back to Dashboard
//       </button>

//       {/* Title */}
//       <h2 className="text-2xl font-bold mb-2">Issue Details: #{issue._id}</h2>
//       <p className="text-gray-600 mb-6">View details and manage the reported issue</p>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {/* Left Side: Image */}
//         <div>
//           <img
//             src={issue.imageUrl}
//             alt="Issue"
//             className="rounded-lg w-full h-64 object-cover shadow-md"
//           />
//           <p className="text-sm text-gray-500 mt-2">Image 1 of 1</p>
//         </div>




        
//         {/* Right Side: Issue Details */}
//         <div className="bg-white rounded-xl shadow p-5">
//           <h3 className="font-semibold text-lg mb-4">Issue Details</h3>
//           <div className="space-y-2 text-sm">
//             <p><span className="font-medium">Issue ID:</span> {issue._id}</p>
//             <p><span className="font-medium">Category:</span> {issue.category}</p>
//             <p><span className="font-medium">Reported On:</span> {issue.createdAt}</p>
//             <p><span className="font-medium">Name:</span> {issue.title}</p>
//             <p><span className="font-medium">Phone:</span> {issue.contactNumber}</p>
//             <p><span className="font-medium">Latitude:</span> {issue.latitude || "N/A"}</p>
//             <p><span className="font-medium">Longitude:</span> {issue.longitude || "N/A"}</p>
//           </div>

//           {/* Update Status */}
//           <div className="mt-4">
//             <label className="block text-sm font-medium mb-1">Update Status</label>
//             <select
//               className="border rounded-lg p-2 w-full"
//               value={status}
//               onChange={(e) => setStatus(e.target.value)}
//             >
//               <option>Pending</option>
//               <option>In Progress</option>
//               <option>Resolved</option>
//             </select>
//             <button
//               onClick={handleStatusUpdate}
//               className="mt-2 px-4 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600"
//               disabled={loading}
//             >
//               {loading ? "Saving..." : "Save"}
//             </button>
//             {message.info && <p className="text-sm text-green-600 mt-1">{message.info}</p>}
//           </div>
//         </div>
//       </div>

//       {/* Location Map */}
//       <div className="mt-6 bg-white rounded-xl shadow p-5">
//         <h3 className="font-semibold text-lg mb-3">Location</h3>
//         <Map latitude={issue.latitude} longitude={issue.longitude} />
//       </div>

//       {/* Send Updates */}
//       <div className="mt-6 bg-white rounded-xl shadow p-5">
//         <h3 className="font-semibold text-lg mb-3">Send Updates & Notifications</h3>
//         <div className="flex space-x-4 mb-4">
//           <button
//             onClick={() => handleSendNotification("email")}
//             className="px-4 py-2 bg-blue-500 text-white rounded-lg"
//           >
//             Email
//           </button>
//           <button
//             onClick={() => handleSendNotification("sms")}
//             className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg"
//           >
//             SMS
//           </button>
//         </div>
//         <input
//           type="email"
//           placeholder="Type email"
//           className="border p-2 rounded-lg w-full mb-3"
//           value={message.email}
//           onChange={(e) => setMessage({ ...message, email: e.target.value })}
//         />
//         <input
//           type="text"
//           placeholder="Subject"
//           className="border p-2 rounded-lg w-full mb-3"
//           value={message.subject}
//           onChange={(e) => setMessage({ ...message, subject: e.target.value })}
//         />
//         <textarea
//           placeholder="Message"
//           className="border p-2 rounded-lg w-full mb-3"
//           rows="3"
//           value={message.body}
//           onChange={(e) => setMessage({ ...message, body: e.target.value })}
//         ></textarea>
//       </div>
//     </div>
//   );
// }







import React, { useState } from "react";
import axios from "axios";
import Map from "./Map";

export default function IssueDetails({ issue, onBack }) {
  const [status, setStatus] = useState(issue?.status || "Pending");
  const [loading, setLoading] = useState(false);

  // 🔹 Notification Message State
  const [message, setMessage] = useState({
    email: "",
    subject: "",
    body: "",
    info: ""
  });

  if (!issue) return <div>No Issue Selected</div>;

  // 🔹 Update Status API call
  const handleStatusUpdate = async () => {
    try {
      setLoading(true);
      const res = await axios.put(`/api/complaints/${issue.id}`, { status });
      console.log("Updated issue:", res.data);
      setMessage((prev) => ({ ...prev, info: "Status updated successfully!" }));
    } catch (err) {
      console.error("Failed to update status:", err);
      setMessage((prev) => ({ ...prev, info: "Failed to update status." }));
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Send Notification API call (email/sms)
  const handleSendNotification = async (type) => {
    try {
      setLoading(true);
      await axios.post(`/api/complaints/${issue._id}/notify`, {
        type,
        email: type === "email" ? message.email : undefined,
        subject: message.subject,
        message: message.body,
      });
      setMessage((prev) => ({ ...prev, info: `Notification sent via ${type}` }));
    } catch (err) {
      console.error("Failed to send notification:", err);
      setMessage((prev) => ({ ...prev, info: "Failed to send notification." }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      {/* Back Button */}
      <button onClick={onBack} className="text-blue-600 hover:underline mb-4 flex items-center">
        ← Back to Dashboard
      </button>

      {/* Title */}
      <h2 className="text-2xl font-bold mb-2">Issue Details: #{issue._id}</h2>
      <p className="text-gray-600 mb-6">View details and manage the reported issue</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Side: Image + Audio */}
        <div>
          {/* Image */}
          {issue.imageUrl ? (
            <>
              <img
                src={issue.imageUrl}
                alt="Issue"
                className="rounded-lg w-full h-64 object-cover shadow-md"
              />
              <p className="text-sm text-gray-500 mt-2">Image 1 of 1</p>
            </>
          ) : (
            <p className="text-gray-500 italic">No Image Available</p>
          )}

          {/* Audio */}
          {issue.audioUrl ? (
            <div className="mt-4">
              <h4 className="font-medium mb-2">Attached Audio</h4>
              <audio controls className="w-full">
                <source src={issue.audioUrl} type="audio/mpeg" />
                Your browser does not support the audio element.
              </audio>
            </div>
          ) : (
            <p className="text-gray-500 italic mt-4">No Audio Available</p>
          )}
        </div>

        {/* Right Side: Issue Details */}
        <div className="bg-white rounded-xl shadow p-5">
          <h3 className="font-semibold text-lg mb-4">Issue Details</h3>
          <div className="space-y-2 text-sm">
            <p><span className="font-medium">Issue ID:</span> {issue._id}</p>
            <p><span className="font-medium">Category:</span> {issue.category}</p>
            <p><span className="font-medium">Reported On:</span> {issue.createdAt}</p>
            <p><span className="font-medium">Name:</span> {issue.title}</p>
            <p><span className="font-medium">Phone:</span> {issue.contactNumber}</p>
            <p><span className="font-medium">Latitude:</span> {issue.latitude || "N/A"}</p>
            <p><span className="font-medium">Longitude:</span> {issue.longitude || "N/A"}</p>
          </div>

          {/* Update Status */}
          <div className="mt-4">
            <label className="block text-sm font-medium mb-1">Update Status</label>
            <select
              className="border rounded-lg p-2 w-full"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Resolved</option>
            </select>
            <button
              onClick={handleStatusUpdate}
              className="mt-2 px-4 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save"}
            </button>
            {message.info && <p className="text-sm text-green-600 mt-1">{message.info}</p>}
          </div>
        </div>
      </div>

      {/* Location Map */}
      <div className="mt-6 bg-white rounded-xl shadow p-5">
        <h3 className="font-semibold text-lg mb-3">Location</h3>
        <Map latitude={issue.latitude} longitude={issue.longitude} />
      </div>

      {/* Send Updates */}
      <div className="mt-6 bg-white rounded-xl shadow p-5">
        <h3 className="font-semibold text-lg mb-3">Send Updates & Notifications</h3>
        <div className="flex space-x-4 mb-4">
          <button
            onClick={() => handleSendNotification("email")}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg"
          >
            Email
          </button>
          <button
            onClick={() => handleSendNotification("sms")}
            className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg"
          >
            SMS
          </button>
        </div>
        <input
          type="email"
          placeholder="Type email"
          className="border p-2 rounded-lg w-full mb-3"
          value={message.email}
          onChange={(e) => setMessage({ ...message, email: e.target.value })}
        />
        <input
          type="text"
          placeholder="Subject"
          className="border p-2 rounded-lg w-full mb-3"
          value={message.subject}
          onChange={(e) => setMessage({ ...message, subject: e.target.value })}
        />
        <textarea
          placeholder="Message"
          className="border p-2 rounded-lg w-full mb-3"
          rows="3"
          value={message.body}
          onChange={(e) => setMessage({ ...message, body: e.target.value })}
        ></textarea>
      </div>
    </div>
  );
}
