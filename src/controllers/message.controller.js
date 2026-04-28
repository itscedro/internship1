const Message = require("../models/message.model");

exports.create = async (req, res) => {
  const msg = await Message.create(req.body);
  res.json(msg);
};

exports.getAll = async (req, res) => {
  const messages = await Message.findAll();
  res.json(messages);
};