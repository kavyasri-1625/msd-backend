import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MongoDB connection
const mongoURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/budgetTracker";
mongoose
  .connect(mongoURI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ Define Schema & Model
const transactionSchema = new mongoose.Schema({
  text: String,
  amount: Number,
  date: { type: Date, default: Date.now },
});
const Transaction = mongoose.model("Transaction", transactionSchema);

// ✅ Routes
app.get("/", (req, res) => {
  res.json({ message: "Backend is running successfully 🚀" });
});

app.get("/transactions", async (req, res) => {
  try {
    const transactions = await Transaction.find();
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: "Failed to load transactions" });
  }
});

app.post("/transactions", async (req, res) => {
  try {
    const { text, amount } = req.body;
    const newTransaction = new Transaction({ text, amount });
    await newTransaction.save();
    res.status(201).json(newTransaction);
  } catch (error) {
    res.status(400).json({ error: "Failed to create transaction" });
  }
});

// ✅ Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
