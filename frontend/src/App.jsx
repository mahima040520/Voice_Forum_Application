






import { Routes, Route } from "react-router-dom";
import HomeApp from "./App.orig.jsx";
import AdminApp from './admin/App.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        <Route path="/" element={<HomeApp />} />
        <Route path="/admin/*" element={<AdminApp />} />
      </Routes>
    </div>
  );
}
