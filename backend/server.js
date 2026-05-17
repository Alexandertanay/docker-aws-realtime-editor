import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { YSocketIO } from "y-socket.io/dist/server";

const app = express();
app.use(express.static("publicc"))
const httpServer = createServer(app);

const io = new Server(httpServer, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

const ysocketio = new YSocketIO(io);
ysocketio.initialize();



app.get("/health", (req, res) => {
    res.status(200).json({
        message: "ok",
        success: true
    });
});

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Backend is running successfully 🚀");
});

httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});