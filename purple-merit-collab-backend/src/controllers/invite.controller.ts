import { Request, Response } from "express";
import { prisma } from "../prisma";
import crypto from "crypto";
import { Role } from "@prisma/client";

/**
 * GET /api/invites/me
 */
export const getMyInvites = async (req: any, res: Response) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user.id },
  });

  const invites = await prisma.invite.findMany({
    where: {
      email: user!.email,
      expiresAt: { gt: new Date() },
    },
    include: { project: true },
  });

  res.json(invites);
};

/**
 * POST /api/invites/:projectId
 * OWNER only (checked via requireProjectRole in projects)
 */
export const inviteUser = async (req: any, res: Response) => {
  const { projectId } = req.params;
  const { email, role = Role.MEMBER } = req.body;

  const expiresAt = new Date();
  expiresAt.setHours(expiresAt.getHours() + 24);

  const invite = await prisma.invite.create({
    data: {
      projectId,
      email,
      role,
      token: crypto.randomUUID(),
      expiresAt,
    },
  });

  res.status(201).json(invite);
};

/**
 * POST /api/invites/accept/:token
 */
export const acceptInvite = async (req: any, res: Response) => {
  const { token } = req.params;

  const invite = await prisma.invite.findUnique({ where: { token } });
  if (!invite) return res.status(404).json({ error: "Invite not found" });
  if (invite.expiresAt < new Date())
    return res.status(400).json({ error: "Invite expired" });

  const exists = await prisma.projectMember.findUnique({
    where: {
      userId_projectId: {
        userId: req.user.id,
        projectId: invite.projectId,
      },
    },
  });

  if (exists) return res.status(400).json({ error: "Already a member" });

  await prisma.projectMember.create({
    data: {
      userId: req.user.id,
      projectId: invite.projectId,
      role: invite.role,
    },
  });

  await prisma.invite.delete({ where: { id: invite.id } });

  res.json({ message: "Invite accepted" });
};
