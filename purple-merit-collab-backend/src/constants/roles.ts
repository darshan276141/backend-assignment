import { Role } from "@prisma/client";

export const OWNER_ONLY = [Role.OWNER];
export const OWNER_OR_MEMBER = [Role.OWNER, Role.MEMBER];
export const ALL_ROLES = [Role.OWNER, Role.MEMBER];
