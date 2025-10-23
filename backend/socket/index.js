import { socketAuth } from "../middleware/socketAuth.js";
import Message from "../models/Message.js";
import Room from "../models/Room.js";
import User from "../models/User.js";

export const socketHandler = (io) => {
  io.use(socketAuth);

  io.on("connection", (socket) => {
    console.log("User connected:", socket.userId);

    // Join a room
    socket.on("joinRoom", (roomId) => {
      socket.join(roomId);
      console.log(`User ${socket.userId} joined room ${roomId}`);
      io.to(roomId).emit("userJoined", socket.userId);
    });

    // Leave room
    socket.on("leaveRoom", (roomId) => {
      socket.leave(roomId);
      io.to(roomId).emit("userLeft", socket.userId);
    });

    // Send message
    socket.on("sendMessage", async (data) => {
      const { roomId, text } = data;
      const msg = await Message.create({
        room: roomId,
        sender: socket.userId,
        text,
      });
      const populated = await msg.populate("sender", "name");
      io.to(roomId).emit("receiveMessage", populated);
    });

    // Update online status
    socket.on("disconnect", async () => {
      console.log("User disconnected:", socket.userId);
      await User.findByIdAndUpdate(socket.userId, { status: "offline" });
      io.emit("updateUserStatus", { userId: socket.userId, status: "offline" });
    });

    // Set user online
    User.findByIdAndUpdate(socket.userId, { status: "online" });
    io.emit("updateUserStatus", { userId: socket.userId, status: "online" });
  });
};
