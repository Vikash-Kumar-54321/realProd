import mongoose from "mongoose";

const followupSchema = new mongoose.Schema(
  {
    lead: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lead",
      required: true,
    },

    message: {
      type: String,
      required: true,
    },

    scheduledAt: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "sent", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("FollowUp", followupSchema);
