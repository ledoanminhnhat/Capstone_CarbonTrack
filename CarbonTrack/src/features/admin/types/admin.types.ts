import type { Role } from "@/types";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  activityCount: number;
  avatarUrl: string | null;
  points: number;
  createdAt: string | null;
  lastActiveAt: string | null;
}

export type RoleFilter = "ALL" | Role;
