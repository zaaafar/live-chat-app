import { useEffect, useState, useRef } from "react";
import { Container, TextField, Button, Paper, Typography } from "@mui/material";
import socket from "../Socket";
import API from "../utils/api";

export default function ChatRoom() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const chatEndRef = useRef();

  const chatId = "global"; // single room for simplicity

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await API.get(`/messages/${chatId}`);
        setMessages(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMessages();
  }, []);

  useEffect(() => {
    socket.on("receiveMessage", (msg) => setMessages((prev) => [...prev, msg]));
    return () => socket.off("receiveMessage");
  }, []);

  const sendMessage = async () => {
    if (!text.trim()) return;
    const msgData = { chatId, text };
    try {
      await API.post("/messages", msgData);
      socket.emit("sendMessage", msgData);
      setText("");
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <Container maxWidth="sm" sx={{ mt: 3 }}>
      <Paper sx={{ p: 2, height: "60vh", overflowY: "auto", mb: 2 }}>
        {messages.map((msg, i) => (
          <Typography key={i} variant="body1">
            <strong>{msg.sender}</strong>: {msg.text}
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
      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 1 }}
        onClick={sendMessage}
      >
        Send
      </Button>
    </Container>
  );
}
