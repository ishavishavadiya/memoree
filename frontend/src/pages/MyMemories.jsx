import React, { useEffect, useState } from "react";
import "./MyMemories.css";
import { api } from "../api";
import MemoryCard from "../components/MemoryCard";

const MyMemories = () => {
  const [memories, setMemories] = useState([]);
  const [activeTab, setActiveTab] = useState("personal");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMemories();
  }, []);

  const fetchMemories = async () => {
    setLoading(true);
    try {
      const res = await api.get("/memories");
      setMemories(res.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to load memories");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this memory?")) return;

    try {
      await api.delete(`/memories/${id}`);
      setMemories(prev => prev.filter(m => m._id !== id));
      alert("Memory deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to delete memory.");
    }
  };

  const handleUpdate = async (id, updates, file) => {
    try {
      let res;
      if (file) {
        const formData = new FormData();
        Object.keys(updates).forEach(key => formData.append(key, updates[key]));
        formData.append("file", file);
        res = await api.put(`/memories/${id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        res = await api.put(`/memories/${id}`, updates);
      }
      setMemories(prev => prev.map(m => (m._id === id ? res.data : m)));
      alert("Memory updated successfully!");
    } catch (err) {
      console.error("Update error:", err.response || err);
      alert("Failed to update memory.");
    }
  };

  const filteredMemories = memories.filter(m => {
    if (activeTab === "personal") return m.capsuleType === "Personal (Only Me)";
    if (activeTab === "shared") return m.capsuleType === "Shared with Others";
    if (activeTab === "family") return m.capsuleType === "Family Capsule";
    return true;
  });

  const stats = {
    total: memories.length,
    locked: memories.filter(m => new Date(m.unlockDate) > new Date()).length,
    unlocked: memories.filter(m => new Date(m.unlockDate) <= new Date()).length,
    shared: memories.filter(m => m.capsuleType === "Shared with Others").length,
  };

  return (
    <div className="memories-page">
      <div className="floating-shapes">
        <div className="shape shape1"></div>
        <div className="shape shape2"></div>
        <div className="shape shape3"></div>
      </div>

      <div className="memories-card">
        <h2>My Memories</h2>
        <p className="subtitle">Your personal time capsule collection</p>

        <div className="stats">
          <div className="stat-box">
            <span>🌐</span>
            <h3>{stats.total}</h3>
            <p>Total Capsules</p>
          </div>
          <div className="stat-box">
            <span>🔒</span>
            <h3>{stats.locked}</h3>
            <p>Locked</p>
          </div>
          <div className="stat-box">
            <span>🔓</span>
            <h3>{stats.unlocked}</h3>
            <p>Unlocked</p>
          </div>
          <div className="stat-box">
            <span>📤</span>
            <h3>{stats.shared}</h3>
            <p>Shared</p>
          </div>
        </div>

        <div className="tabs">
          <button className={activeTab==="personal" ? "active" : ""} onClick={()=>setActiveTab("personal")}>My Capsules</button>
          <button className={activeTab==="shared" ? "active" : ""} onClick={()=>setActiveTab("shared")}>Shared with Me</button>
          <button className={activeTab==="family" ? "active" : ""} onClick={()=>setActiveTab("family")}>Family Capsules</button>
        </div>

        {loading ? (
          <p className="loading">Loading memories...</p>
        ) : error ? (
          <p className="error">{error}</p>
        ) : filteredMemories.length === 0 ? (
          <p className="empty">No memories found in this category.</p>
        ) : (
          <div className="memories-grid">
            {filteredMemories.map(memory => (
              <MemoryCard
                key={memory._id}
                memory={memory}
                onDelete={() => handleDelete(memory._id)}
                onUpdate={handleUpdate}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyMemories;
