const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema(
  {},
  {
    collection: "messages",
    strict: false,
  }
);

module.exports = mongoose.model("Message", MessageSchema);