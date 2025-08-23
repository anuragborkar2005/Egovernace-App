import express from "express";
import cors from "cors";
import { authRouter } from "../routes/auth.routes.js";
import { grievanceRouter } from "../routes/grievance.routes.js";
import { Server } from "socket.io";
import http from "http";
import cookieParser from "cookie-parser";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

app.set("socketio", io);

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

app.use("/api/auth", authRouter);
app.use("/api/grievances", grievanceRouter);

export { app };
