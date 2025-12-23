import mongoose from "mongoose";
import "../Users/Usermongo.js"; // Import User model first

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: [
      "Sports & Fitness",
      "Music",
      "Art",
      "Technology",
      "Education",
      "Food & Drink",
      "Other",
    ],
  },
  privacy: {
    type: String,
    enum: [
      "Public - Anyone can see and join",
      "Friends Only - Only friends can see",
      "Private - invite only",
    ],
    default: "Public - Anyone can see and join",
  },
  description: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
  locationName: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: false,
  },
  ticketPrice: {
    type: Number,
    required: false,
    default: 0,
  },
  maxAttendees: {
    type: Number,
    required: false,
  },
  coverImage: {
    type: String,
    required: true,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  attendees: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update timestamp on save
eventSchema.pre("save", function (next) {
  this.updatedAt = new Date();
  next();
});

const Event = mongoose.model("Event", eventSchema);
export default Event;
