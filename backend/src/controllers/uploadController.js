import Memory from "../models/Memory.js";

export const uploadFile = async (req, res) => {
  try {
    console.log("🚀 Upload request received");
    console.log("req.user:", req.user);
    console.log("req.file:", req.file);
    console.log("req.body:", req.body);

    if (!req.file) return res.status(400).json({ message: "File is required" });

    const memory = await Memory.create({
      user: req.user._id,
      title: req.body.title,
      description: req.body.description,
      unlockDate: req.body.unlockDate,
      capsuleType: req.body.capsuleType,
      receiverType: req.body.receiverType,
      phoneNumbers: req.body.phoneNumbers,
      sendTime: req.body.sendTime,
      personalMessage: req.body.personalMessage,
      filePath: req.file.filename,
    });

    console.log("✅ Memory saved:", memory);

    res.status(201).json({ message: "Memory uploaded successfully", memory });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
