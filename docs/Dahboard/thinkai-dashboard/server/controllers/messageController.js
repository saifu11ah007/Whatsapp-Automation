const Message = require("../models/Message");

const getMessages = async (req, res) => {
  try {
    const phone = req.params.phone;

    const messages = await Message.find({
      phone: phone,
    }).sort({
      timestamp: 1,
    });

    res.json(messages);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

module.exports = {
  getMessages,
};