const axios = require("axios");
const Message = require("../models/Message");

const sendMessage = async (req, res) => {
  try {
    const { phone, message } = req.body;

    await axios.post(
      `https://graph.facebook.com/v23.0/${process.env.PHONE_NUMBER_ID}/messages`,
      {
        messaging_product: "whatsapp",
        to: phone,
        type: "text",
        text: {
          body: message,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    await Message.create({
      phone,
      sender: "human",
      message,
      timestamp: new Date(),
    });

    res.json({
      success: true,
    });
  } catch (err) {
    console.error(err.response?.data || err.message);

    res.status(500).json({
      success: false,
    });
  }
};

module.exports = {
  sendMessage,
};