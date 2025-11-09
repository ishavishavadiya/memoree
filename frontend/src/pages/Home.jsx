import React, { useEffect, useState } from "react";
import { api } from "../api";
import "./Home.css";
import { useNavigate } from "react-router-dom";
import MemoryCard from "../components/MemoryCard";

const Home = () => {
  const navigate = useNavigate();
  const [memories, setMemories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMemories = async () => {
      try {
        const res = await api.get("/memories"); // token sent automatically via api.js
        setMemories(res.data.reverse()); // latest first
      } catch (err) {
        console.error("Error fetching memories:", err);
        if (err.response && err.response.status === 401) {
          setError("Unauthorized. Please login to view memories.");
        } else {
          setError("Failed to load memories. Please try again later.");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchMemories();
  }, []);

  return (
    <div className="home">
      {/* FLOATING BACKGROUND SHAPES */}
      <div className="floating-shapes">
        <div className="shape shape1"></div>
        <div className="shape shape2"></div>
        <div className="shape shape3"></div>
        <div className="shape shape4"></div>
      </div>

      {/* HERO */}
      <section className="hero">
        <h1 className="title">Memoré</h1>
        <p className="subtitle">Preserve today. Unlock tomorrow.</p>
        <button className="cta" onClick={() => navigate("/upload")}>
          Create Capsule
        </button>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="feature">
          <div className="icon">🔒</div>
          <h3>Secure Storage</h3>
          <p>Your memories are safely encrypted and stored until unlock time.</p>
        </div>
        <div className="feature">
          <div className="icon">⏰</div>
          <h3>Timed Release</h3>
          <p>Set any future date to unlock your precious memories.</p>
        </div>
        <div className="feature">
          <div className="icon">🎥</div>
          <h3>Rich Media</h3>
          <p>Store photos, videos, notes, and more in your time capsule.</p>
        </div>
      </section>

      {/* MEMORIES */}
      <section className="memories-section">
        <h2>Recent Memories</h2>
        {loading ? (
          <p>Loading memories...</p>
        ) : error ? (
          <p className="error">{error}</p>
        ) : memories.length === 0 ? (
          <p>No memories yet. Create your first capsule!</p>
        ) : (
          <div className="memories-grid">
            {memories.map((memory) => (
              <MemoryCard key={memory._id} memory={memory} />
            ))}
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>Join thousands preserving their memories for the future.</p>
      </footer>
    </div>
  );
};

export default Home;
