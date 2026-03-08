const express = require("express");
const router = express.Router();
const Message = require("../models/Message");

//To Create message
router.post("/", async (req, res) => {
  const newMessage = new Message(req.body);
  const saved = await newMessage.save();
  res.json(saved);
});

//To Get all messages
router.get("/", async (req, res) => {
  const messages = await Message.find();
  res.json(messages);
});

module.exports = router;
