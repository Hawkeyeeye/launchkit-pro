import type { LucideIcon } from "lucide-react";

export type RoleName = "Owner" | "Admin" | "Member" | "Viewer";

export type Permission =
  | "dashboard.view"
  | "users.view"
  | "users.invite"
  | "users.manage"
  | "roles.view"
  | "roles.manage"
  | "analytics.view"
  | "billing.view"
  | "billing.manage"
  | "settings.view"
  | "settings.manage";

export type UserStatus = "active" | "invited" | "suspended";
export type InvoiceStatus = "paid" | "open" | "failed";
export type PlanStatus = "active" | "trialing" | "past_due";
export type ActivityTone = "info" | "success" | "warning" | "danger";

export interface Role {
  name: RoleName;
  description: string;
  seats: number;
  permissions: Permission[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: RoleName;
  status: UserStatus;
  company: string;
  location: string;
  lastSeen: string;
  joinedAt: string;
  avatar: string;
  mrr: number;
}

export interface Metric {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down" | "flat";
  accent: "blue" | "green" | "amber" | "violet";
}

export interface RevenuePoint {
  month: string;
  revenue: number;
  users: number;
  churn: number;
}

export interface UsagePoint {
  name: string;
  value: number;
  limit: number;
}

export interface Invoice {
  id: string;
  customer: string;
  amount: number;
  status: InvoiceStatus;
  date: string;
  plan: string;
}

export interface ActivityLog {
  id: string;
  actor: string;
  action: string;
  target: string;
  time: string;
  tone: ActivityTone;
}

export interface ComponentInventoryItem {
  name: string;
  category: "Core" | "Navigation" | "Data" | "Feedback" | "Dashboard" | "Users" | "Billing" | "Forms";
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  permission?: Permission;
}

export interface SupabaseStatus {
  enabled: boolean;
  message: string;
}
