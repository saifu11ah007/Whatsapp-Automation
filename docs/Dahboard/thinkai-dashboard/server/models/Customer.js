const mongoose = require("mongoose");

const CustomerSchema = new mongoose.Schema(
  {},
  {
    collection: "customers",
    strict: false,
  }
);

module.exports = mongoose.model("Customer", CustomerSchema);