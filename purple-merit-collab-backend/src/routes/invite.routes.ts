import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import {
  inviteUser,
  acceptInvite,
  getMyInvites,
} from "../controllers/invite.controller";

const router = Router();

/* OWNER creates invite */
router.post("/:projectId", authenticate, inviteUser);

/* Logged-in user sees their invites */
router.get("/me", authenticate, getMyInvites);

/* Accept invite */
router.post("/accept/:token", authenticate, acceptInvite);

export default router;
