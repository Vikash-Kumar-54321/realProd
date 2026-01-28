import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      index: true,
    },

    email: {
      type: String,
      lowercase: true,
    },

    source: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "LeadSource",
      required: true,
    },

    status: {
      type: String,
      enum: ["new", "contacted", "followup", "converted", "lost"],
      default: "new",
    },

    metadata: {
      type: Object, // raw payload from IndiaMART / website / others
    },

    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Lead", leadSchema);
