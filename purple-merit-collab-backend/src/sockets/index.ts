import { Server } from "socket.io";
import { Server as HttpServer } from "http";

export const initSocket = (server: HttpServer) => {
  const io = new Server(server, {
    cors: { origin: "*" }
  });

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("join-project", (projectId: string) => {
      socket.join(projectId);
      socket.to(projectId).emit("user-joined", socket.id);
    });

    socket.on("file-change", (data) => {
      socket.to(data.projectId).emit("file-updated", data);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
};