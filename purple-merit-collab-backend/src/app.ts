import express from "express";
import cors from "cors";
import morgan from "morgan";

/* ROUTES */
import authRoutes from "./routes/auth.routes";
import projectRoutes from "./routes/project.routes";
import inviteRoutes from "./routes/invite.routes";



const app = express();

app.get("/api/projects-test", (_, res) => {
  res.json({ ok: true });
});


/* GLOBAL MIDDLEWARES */
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

/* HEALTH CHECK */
app.get("/health", (_, res) => {
  res.json({ status: "ok" });
});

/* API ROUTES */
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/invites", inviteRoutes);

/* 404 HANDLER */
app.use((_, res) => {
  res.status(404).json({ error: "Route not found" });
});

export default app;
