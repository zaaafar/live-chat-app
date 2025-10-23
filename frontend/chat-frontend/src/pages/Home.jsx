import { useState } from "react";
import Navbar from "../components/navbar";
import Sidebar from "../components/SideBar";
import ChatWindow from "../components/ChatWindow";

export default function Home() {
  const [currentRoom, setCurrentRoom] = useState(null);

  return (
    <>
      <Navbar />
      <Sidebar currentRoom={currentRoom} setCurrentRoom={setCurrentRoom} />
      <ChatWindow currentRoom={currentRoom} />
    </>
  );
}
