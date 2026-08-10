const mongoose = require("mongoose");

const ChatHistorySchema = new mongoose.Schema(
  {},
  {
    collection: "n8n_chat_histories",
    strict: false,
  }
);

module.exports = mongoose.model("ChatHistory", ChatHistorySchema);