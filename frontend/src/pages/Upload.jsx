import React, { useState } from "react";
import { api } from "../api";
import { motion } from "framer-motion";
import { FiUploadCloud } from "react-icons/fi";
import "./Upload.css";

const Upload = () => {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [unlockDate, setUnlockDate] = useState("");
  const [capsuleType, setCapsuleType] = useState("Personal (Only Me)");
  const [receiverType, setReceiverType] = useState("Send via Email");
  const [phoneNumbers, setPhoneNumbers] = useState("");
  const [sendTime, setSendTime] = useState("Send immediately");
  const [personalMessage, setPersonalMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please upload a file first!");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      alert("You must log in first!");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("unlockDate", unlockDate);
    formData.append("capsuleType", capsuleType);
    formData.append("receiverType", receiverType);
    formData.append("phoneNumbers", phoneNumbers);
    formData.append("sendTime", sendTime);
    formData.append("personalMessage", personalMessage);

    try {
      const res = await api.upload("/uploads", formData); // correct endpoint
      console.log("✅ Memory uploaded:", res.data);
      alert("Memory uploaded successfully!");

      // Reset form
      setFile(null);
      setTitle("");
      setDescription("");
      setUnlockDate("");
      setCapsuleType("Personal (Only Me)");
      setReceiverType("Send via Email");
      setPhoneNumbers("");
      setSendTime("Send immediately");
      setPersonalMessage("");
    } catch (err) {
      console.error("❌ Upload error:", err.response || err.message);
      if (err.response?.status === 401) alert("Unauthorized. Please login first.");
      else if (err.response?.data?.message) alert(`Upload failed: ${err.response.data.message}`);
      else alert("Failed to upload memory. Check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="upload-container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h1 className="upload-title">Create Your Memory Capsule</h1>
      <form className="upload-form" onSubmit={handleSubmit}>
        {/* File Upload */}
        <motion.div className="upload-box" whileHover={{ scale: 1.02 }}>
          <label htmlFor="file-upload" className="upload-label">
            <FiUploadCloud className="upload-icon" />
            <p>{file ? <strong>{file.name}</strong> : <strong>Click to upload</strong>}</p>
          </label>
          <input
            id="file-upload"
            type="file"
            accept="image/*,video/*"
            onChange={handleFileChange}
          />
        </motion.div>

        {/* Title */}
        <div className="input-group">
          <label>Memory Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        {/* Description */}
        <div className="input-group">
          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        {/* Unlock Date */}
        <div className="input-group">
          <label>Unlock Date</label>
          <input
            type="date"
            value={unlockDate}
            onChange={(e) => setUnlockDate(e.target.value)}
            required
          />
        </div>

        {/* Capsule Type */}
        <div className="input-group">
          <label>Capsule Type</label>
          <select
            value={capsuleType}
            onChange={(e) => setCapsuleType(e.target.value)}
          >
            <option>Personal (Only Me)</option>
            <option>Shared with Others</option>
            <option>Family Capsule</option>
          </select>
        </div>

        {/* Additional Fields */}
        {capsuleType !== "Personal (Only Me)" && (
          <>
            <div className="input-group">
              <label>Who will receive this capsule?</label>
              <select
                value={receiverType}
                onChange={(e) => setReceiverType(e.target.value)}
              >
                <option>Send via Email</option>
                <option>Send via Phone/SMS</option>
              </select>
            </div>

            {receiverType === "Send via Phone/SMS" && (
              <div className="input-group">
                <label>Phone Numbers</label>
                <input
                  type="text"
                  value={phoneNumbers}
                  onChange={(e) => setPhoneNumbers(e.target.value)}
                  placeholder="Enter numbers separated by commas"
                />
              </div>
            )}

            <div className="input-group">
              <label>When to send?</label>
              <select
                value={sendTime}
                onChange={(e) => setSendTime(e.target.value)}
              >
                <option>Send immediately</option>
                <option>Send on unlock date</option>
              </select>
            </div>

            <div className="input-group">
              <label>Personal Message (Optional)</label>
              <textarea
                value={personalMessage}
                onChange={(e) => setPersonalMessage(e.target.value)}
                placeholder="Add a personal message..."
              />
            </div>
          </>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Uploading..." : "Upload Memory"}
        </button>
      </form>
    </motion.div>
  );
};

export default Upload;
