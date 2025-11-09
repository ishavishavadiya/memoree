import React, { useState } from "react";
import "./MemoryCard.css";

const MemoryCard = ({ memory, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(memory.title);
  const [description, setDescription] = useState(memory.description);
  const [unlockDate, setUnlockDate] = useState(memory.unlockDate.slice(0, 10));
  const [file, setFile] = useState(null);

  const handleSave = () => {
    if (!onUpdate) return; // safeguard
    const updates = { title, description, unlockDate };
    onUpdate(memory._id, updates, file);
    setIsEditing(false);
  };

  return (
    <div className="memory-card">
      {isEditing ? (
        <>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="edit-input"
            placeholder="Title"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="edit-textarea"
            placeholder="Description"
          />
          <input
            type="date"
            value={unlockDate}
            onChange={(e) => setUnlockDate(e.target.value)}
            className="edit-input"
          />
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            className="edit-input"
          />
          <div className="memory-card-actions">
            <button className="save-btn" onClick={handleSave}>Save</button>
            <button className="cancel-btn" onClick={() => setIsEditing(false)}>Cancel</button>
          </div>
        </>
      ) : (
        <>
          {memory.filePath && (
            <img src={`http://localhost:5050/${memory.filePath}`} alt={memory.title} className="memory-image" />
          )}
          <h3>{memory.title}</h3>
          <p>{memory.description}</p>
          <p className="unlock-date">
            Unlocks on: {new Date(memory.unlockDate).toLocaleDateString()}
          </p>
          <div className="memory-card-actions">
            <button className="edit-btn" onClick={() => setIsEditing(true)}>Edit</button>
            <button className="delete-btn" onClick={onDelete}>Delete</button>
          </div>
        </>
      )}
    </div>
  );
};

export default MemoryCard;
