import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import { requireProjectRole } from "../middlewares/requireProjectRole";
import { OWNER_ONLY, OWNER_OR_MEMBER, ALL_ROLES } from "../constants/roles";

import * as controller from "../controllers/project.controller";

const router = Router();

router.post("/", authenticate, controller.createProject);

router.get(
  "/:id",
  authenticate,
  requireProjectRole(ALL_ROLES),
  controller.getProject
);

router.get(
  "/",
  authenticate,
  controller.listProjects
);


router.put(
  "/:id",
  authenticate,
  requireProjectRole(OWNER_OR_MEMBER),
  controller.updateProject
);

router.delete(
  "/:id",
  authenticate,
  requireProjectRole(OWNER_ONLY),
  controller.deleteProject
);

router.patch(
  "/:id/role",
  authenticate,
  requireProjectRole(OWNER_ONLY),
  controller.updateMemberRole
);

router.delete(
  "/:id/member",
  authenticate,
  requireProjectRole(OWNER_ONLY),
  controller.removeMember
);

export default router;
