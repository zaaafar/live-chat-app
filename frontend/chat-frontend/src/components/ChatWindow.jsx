import { Paper, TextField, Button, Typography, Box } from "@mui/material";
import { useEffect, useState, useRef } from "react";
import API from "../utils/api";
import socket from "../Socket";

export default function ChatWindow({ currentRoom }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const chatEndRef = useRef();

  useEffect(() => {
    if (!currentRoom) return;
    const fetchMessages = async () => {
      try {
        const res = await API.get(`/messages/${currentRoom._id}`);
        setMessages(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMessages();
    socket.emit("joinRoom", currentRoom._id);
    return () => socket.emit("leaveRoom", currentRoom._id);
  }, [currentRoom]);

  useEffect(() => {
    socket.on("receiveMessage", (msg) => {
      if (msg.room === currentRoom._id) setMessages((prev) => [...prev, msg]);
    });
    return () => socket.off("receiveMessage");
  }, [currentRoom]);

  const handleSend = async () => {
    if (!text.trim()) return;
    try {
      await API.post("/messages", { roomId: currentRoom._id, text });
      socket.emit("sendMessage", { roomId: currentRoom._id, text });
      setText("");
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!currentRoom)
    return (
      <Typography variant="h6" sx={{ m: 2 }}>
        Select a room
      </Typography>
    );

  return (
    <Box sx={{ ml: 30, p: 2 }}>
      <Paper sx={{ height: "60vh", overflowY: "auto", p: 2 }}>
        {messages.map((msg) => (
          <Typography key={msg._id}>
            <strong>{msg.sender.name}:</strong> {msg.text}
          </Typography>
        ))}
        <div ref={chatEndRef}></div>
      </Paper>
      <TextField
        fullWidth
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type a message..."
      />
      <Button fullWidth sx={{ mt: 1 }} variant="contained" onClick={handleSend}>
        Send
      </Button>
    </Box>
  );
}
