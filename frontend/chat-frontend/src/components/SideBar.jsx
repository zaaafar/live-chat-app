import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Button,
} from "@mui/material";
import { useState, useEffect } from "react";
import API from "../utils/api";
import RoomModal from "./RoomModal";

export default function Sidebar({ currentRoom, setCurrentRoom }) {
  const [rooms, setRooms] = useState([]);
  const [openModal, setOpenModal] = useState(false);

  const fetchRooms = async () => {
    try {
      const res = await API.get("/rooms");
      setRooms(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleRoomClick = (room) => setCurrentRoom(room);

  const handleRoomCreated = (room) => {
    setRooms([...rooms, room]);
    setCurrentRoom(room);
  };

  return (
    <>
      <Drawer variant="permanent" anchor="left">
        <List>
          {rooms.map((room) => (
            <ListItemButton
              key={room._id}
              selected={currentRoom?._id === room._id}
              onClick={() => handleRoomClick(room)}
            >
              <ListItemText primary={room.name} />
            </ListItemButton>
          ))}
        </List>
        <Button variant="contained" onClick={() => setOpenModal(true)}>
          Create Room
        </Button>
      </Drawer>
      <RoomModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onCreate={handleRoomCreated}
      />
    </>
  );
}
