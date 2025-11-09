import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/login";
import Signup from "./pages/signup";
import About from "./pages/About";
import Upload from "./pages/Upload";
import MyMemories from "./pages/MyMemories";
import CreateCapsule from "./pages/CreateCapsule";
import MemoryView from "./pages/MemoryView";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/about" element={<About />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/mymemories" element={<MyMemories />} />
          <Route path="/create" element={<CreateCapsule />} />
          <Route path="/memory/:id" element={<MemoryView />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
