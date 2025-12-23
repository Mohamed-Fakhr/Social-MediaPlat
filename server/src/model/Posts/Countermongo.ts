import mongoose from "mongoose";

const CounterSchema = new mongoose.Schema({
  _id: { type: String, required: true }, // identifier for the counter (e.g., "postId")
  sequence: { type: Number, default: 0 }, // current sequence value
});

const Counter = mongoose.model("Counter", CounterSchema);
export default Counter;
