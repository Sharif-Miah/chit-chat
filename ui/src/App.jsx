import { useState } from "react";
import "./App.css";
import ChatRoom from "./components/ChatRoom";

function App() {
  const [userName, setUsername] = useState("");
  const [room, setRoom] = useState("");
  const [joined, setJoined] = useState(false);

  const joinRoom = () => {
    if (userName && room) {
      setJoined(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {!joined ? (
        <div className="w-full max-w-md bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-bold mb-4 text-center">
            Join Chat Room
          </h2>
          <input
            type="text"
            placeholder="Username"
            value={userName}
            className="w-full mb-3 p-2 border rounded"
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="text"
             className="w-full mb-3 p-2 border rounded "
            placeholder="Room Id"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
          />
          <button
            onClick={joinRoom}
            className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 cursor-pointer"
          >
            Join Room
          </button>
        </div>
      ) : (
        <ChatRoom userName={userName} room={room} />
      )}
    </div>
  );
}

export default App;
