const Receipt = require("../models/Receipt");

exports.createReceipt = async (req, res) => {
  try {
    const receipt = await Receipt.create(req.body);

    res.status(201).json(receipt);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.getReceipts = async (req, res) => {
  try {
    const receipts = await Receipt.find()

      .sort({
        createdAt: -1,
      });

    res.json(receipts);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
