import { Router } from "express";
import authRoutes from "./modules/auth/auth.routes";

const router = Router();

router.get("/health", (_, res) => {
  res.json({ status: "OK" });
});

router.use("/auth", authRoutes);

export default router;
