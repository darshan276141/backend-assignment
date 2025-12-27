// requireProjectRole.ts
import { Request, Response, NextFunction } from "express";
import { prisma } from "../prisma";

export const requireProjectRole = (roles: string[]) => {
  return async (req: any, res: Response, next: NextFunction) => {
    const { id: projectId } = req.params;
    const userId = req.user.id;

    const project = await prisma.project.findUnique({
      where: { id: projectId },
      include: { members: true },
    });

    if (!project) return res.status(404).json({ error: "Project not found" });

    // Owner has all privileges
    if (project.ownerId === userId) return next();

    // Check ProjectMember role
    const membership = project.members.find(m => m.userId === userId);
    if (!membership || !roles.includes(membership.role)) {
      return res.status(403).json({ error: "Forbidden" });
    }

    next();
  };
};
