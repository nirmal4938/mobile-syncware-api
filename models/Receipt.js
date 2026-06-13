const mongoose = require("mongoose");

const receiptSchema = new mongoose.Schema(
  {
    type: {
      type: String,

      enum: ["BUY", "SELL"],

      required: true,
    },

    customerName: String,

    customerPhone: String,

    brand: String,

    deviceModel: String,

    imei1: String,

    imei2: String,

    amount: Number,
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Receipt", receiptSchema);
