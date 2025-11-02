import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();

// ✅ Middlewares
app.use(cors());
app.use(express.json());

// ✅ MongoDB Connection
const mongoURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/budgetTracker";

mongoose
  .connect(mongoURI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection failed:", err));

// ✅ Define Schema & Model
const transactionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  amount: { type: Number, required: true },
  type: { type: String, enum: ["income", "expense"], required: true },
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
    const { title, amount, type } = req.body;
    const newTransaction = new Transaction({ title, amount, type });
    await newTransaction.save();
    res.status(201).json(newTransaction);
  } catch (error) {
    res.status(400).json({ error: "Failed to create transaction" });
  }
});

// ✅ DELETE all transactions (reset)
app.delete("/transactions", async (req, res) => {
  try {
    await Transaction.deleteMany({});
    res.json({ message: "All transactions deleted" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete transactions" });
  }
});

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
