import mongoose from "mongoose";

const memorySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    unlockDate: { type: Date, required: true },
    capsuleType: { type: String, default: "Personal (Only Me)" },
    receiverType: { type: String },
    phoneNumbers: { type: String },
    sendTime: { type: String },
    personalMessage: { type: String },
    filePath: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Memory", memorySchema);
