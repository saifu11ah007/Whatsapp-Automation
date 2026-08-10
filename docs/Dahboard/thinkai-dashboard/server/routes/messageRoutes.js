const express = require("express");

const router = express.Router();

const {
  getMessages,
} = require("../controllers/messageController.js");

router.get("/:phone", getMessages);

module.exports = router;