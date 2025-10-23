import Message from "../models/Message.js";

export const getMessages = async (req, res) => {
  try {
    const messages = await Message.find({ room: req.params.roomId })
      .sort("createdAt")
      .populate("sender", "name");
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const sendMessage = async (req, res) => {
  const { roomId, text } = req.body;
  try {
    const msg = await Message.create({
      room: roomId,
      sender: req.userId,
      text,
    });
    res.status(201).json(await msg.populate("sender", "name"));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
