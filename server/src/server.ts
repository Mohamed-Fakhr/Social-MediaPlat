import http from "http";
import app from "./app.js";
import dotenv from "dotenv";
import connectToDatabase from "./servics/mongo.js";
// Load environment variables
dotenv.config();
const PORT = process.env.PORT;

// Create and start server
const server = http.createServer(app);
async function startServer() {
  try {
    await connectToDatabase();
    console.log("Connected to MongoDB...");
    server.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}...`);
    });
  } catch (error) {
    console.error("Error starting the server:", error);
  }
}
startServer();
