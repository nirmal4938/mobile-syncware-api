const express = require("express");

const router = express.Router();

const {
  createReceipt,

  getReceipts,
} = require("../controllers/receiptController");

router.post("/", createReceipt);

router.get("/", getReceipts);

module.exports = router;
