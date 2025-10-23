import { Modal, Box, TextField, Button } from "@mui/material";
import { useState } from "react";
import API from "../utils/api";

export default function RoomModal({ open, onClose, onCreate }) {
  const [name, setName] = useState("");

  const handleCreate = async () => {
    if (!name.trim()) return;
    try {
      const res = await API.post("/rooms", { name, participants: [] });
      onCreate(res.data);
      setName("");
      onClose();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          bgcolor: "background.paper",
          p: 4,
        }}
      >
        <TextField
          fullWidth
          label="Room Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 2 }}
          onClick={handleCreate}
        >
          Create
        </Button>
      </Box>
    </Modal>
  );
}
