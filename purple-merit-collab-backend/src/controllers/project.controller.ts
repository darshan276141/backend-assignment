import { Request, Response } from "express";
import { prisma } from "../prisma";
import { Role } from "@prisma/client";

export const createProject = async (req: Request, res: Response) => {
  const userId = req.user!.id;

  const project = await prisma.project.create({
    data: {
      name: req.body.name,
      ownerId: userId,
      members: {
        create: {
          userId,
          role: Role.OWNER,
        },
      },
    },
  });

  res.status(201).json(project);
};

export const getProject = async (req: Request, res: Response) => {
  const project = await prisma.project.findUnique({
    where: { id: req.params.id },
    include: { members: true },
  });

  if (!project) {
    return res.status(404).json({ message: "Project not found" });
  }

  res.json(project);
};

export const updateProject = async (req: Request, res: Response) => {
  const project = await prisma.project.update({
    where: { id: req.params.id },
    data: { name: req.body.name },
  });

  res.json(project);
};

export const deleteProject = async (req: Request, res: Response) => {
  await prisma.project.delete({
    where: { id: req.params.id },
  });

  res.status(204).send();
};
export const inviteMember = async (req: Request, res: Response) => {
  const { email, role } = req.body;
  const projectId = req.params.id;

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const existing = await prisma.projectMember.findUnique({
    where: {
      userId_projectId: {
        userId: user.id,
        projectId,
      },
    },
  });

  if (existing) {
    return res
      .status(400)
      .json({ message: "User already part of project" });
  }

  const member = await prisma.projectMember.create({
    data: {
      userId: user.id,
      projectId,
      role,
    },
  });

  res.status(201).json(member);
};
export const updateMemberRole = async (req: Request, res: Response) => {
  const { userId, role } = req.body;
  const projectId = req.params.id;

  const member = await prisma.projectMember.update({
    where: {
      userId_projectId: {
        userId,
        projectId,
      },
    },
    data: { role },
  });

  res.json(member);
};
export const removeMember = async (req: Request, res: Response) => {
  const { userId } = req.body;
  const projectId = req.params.id;

  await prisma.projectMember.delete({
    where: {
      userId_projectId: {
        userId,
        projectId,
      },
    },
  });

  res.status(204).send();
};
export const listProjects = async (req: any, res: Response) => {
  const userId = req.user.id;

  const projects = await prisma.project.findMany({
    where: {
      OR: [
        { ownerId: userId },
        { members: { some: { userId } } }
      ]
    }
  });

  res.json(projects);
};
