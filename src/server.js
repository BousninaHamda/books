import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./lib/db.js";
import bookRoutes from "./routes/book.route.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use("/api", bookRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  connectDB();
});
