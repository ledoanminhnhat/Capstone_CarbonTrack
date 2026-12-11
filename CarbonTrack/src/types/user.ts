import type { Role } from "./auth";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: Role;
  points: number;
  avatarUrl: string | null;
  yearlyGoalKg: number;
  hasPassword: boolean;
}

export type UploadKind = "post" | "avatar";

export interface UploadSignature {
  cloudName: string;
  apiKey: string;
  timestamp: number;
  signature: string;
  folder: string;
  allowedFormats: string;
  transformation: string;
}
