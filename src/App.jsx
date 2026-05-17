import { useState } from "react";
import Editor from "@monaco-editor/react";

export default function App() {
  const [username, setUsername] = useState("");
  const [joined, setJoined] = useState(false);

  if (!joined) {
    return (
      <div style={styles.center}>
        <div style={styles.card}>
          <h2>Enter Username</h2>

          <input
            style={styles.input}
            placeholder="Your name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <button
            style={styles.button}
            onClick={() => username && setJoined(true)}
          >
            Join Room
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* LEFT SIDEBAR */}
      <div style={styles.sidebar}>
        <h3>Active Users</h3>

        <div style={styles.user}>🟢 {username}</div>

        <hr />

        <div>You: {username}</div>
      </div>

      {/* EDITOR */}
      <div style={styles.editor}>
        <Editor
          height="100vh"
          defaultLanguage="javascript"
          defaultValue="// Start coding..."
          theme="vs-dark"
        />
      </div>
    </div>
  );
}

const styles = {
  center: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#1e1e1e",
    color: "white",
  },
  card: {
    padding: 20,
    background: "#2a2a2a",
    borderRadius: 10,
    display: "flex",
    flexDirection: "column",
    gap: 10,
    width: 250,
  },
  input: {
    padding: 10,
    borderRadius: 5,
    border: "none",
  },
  button: {
    padding: 10,
    cursor: "pointer",
    background: "#4caf50",
    color: "white",
    border: "none",
    borderRadius: 5,
  },
  container: {
    display: "flex",
    height: "100vh",
  },
  sidebar: {
    width: 200,
    background: "#111",
    color: "white",
    padding: 10,
  },
  editor: {
    flex: 1,
  },
  user: {
    padding: 5,
  },
};