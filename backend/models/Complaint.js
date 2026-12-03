import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200
    },

    issue: {
      type: String,
      default: "",
      trim: true
    },

    authority: {
      type: String,
      default: "",
      trim: true
    },

    draft: {
      type: String,
      required: true
    },

    language: {
      type: String,
      enum: ["en", "hi", "hinglish"],
      default: "en"
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("Complaint", complaintSchema);