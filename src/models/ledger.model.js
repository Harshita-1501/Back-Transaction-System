const mongoose = require("mongoose");

const ledgerSchema = new mongoose.Schema(
  {
    account: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "account",
      required: [true, "Ledger must be associated with an account"],
      index: true,
      immutable: true,
    },
    amount: {
      type: Number,
      required: [true, "Amount is required for creating a ledger entry"],
      immutable: true,
    },
    transaction: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "transaction",
      required: [true, "Ledger must be associated with a transaction"],
      index: true,
      immutable: true,
    },
    type: {
      type: String,
      enum: {
        values: ["CREDIT", "DEBIT"], // Fixed from {} to []
        message: "Type can be either CREDIT or DEBIT",
      },
      required: [true, "Ledger type is required"],
      immutable: true,
    },
  },
  {
    timestamps: true,
  },
);

function preventLedgerModification(next) {
  next(
    new Error("Ledger entries are immutable and cannot be modified or deleted"),
  );
}

// Attach middleware to prevent updates and deletions
ledgerSchema.pre(
  [
    "updateOne",
    "findOneAndUpdate",
    "deleteOne",
    "findOneAndDelete",
    "updateMany",
    "remove",
    "deleteMany",
    "findOneAndReplace",
  ],
  preventLedgerModification,
);

const ledgerModel = mongoose.model("ledger", ledgerSchema);
module.exports = ledgerModel;
