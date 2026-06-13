require("dotenv").config();

const express = require("express");

const cors = require("cors");

const connectDB = require("./config/db");

connectDB();

const app = express();

app.use(cors());

app.use(express.json());

app.use(
  "/api/receipts",

  require("./routes/receiptRoutes"),
);

app.get("/", (req, res) => {
  res.send("SyncWare Mobile API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
