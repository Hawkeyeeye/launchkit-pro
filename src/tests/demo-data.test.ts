import { describe, expect, it } from "vitest";
import {
  activityLogs,
  componentInventory,
  invoices,
  permissions,
  roles,
  users
} from "../lib/demo-data";
import { formatCurrency, getSupabaseStatus } from "../lib/utils";

describe("demo product data", () => {
  it("ships with enough reusable components to support the sales claim", () => {
    expect(componentInventory).toHaveLength(54);
    expect(componentInventory.map((component) => component.category)).toContain("Billing");
    expect(componentInventory.map((component) => component.category)).toContain("Data");
  });

  it("includes buyer-relevant admin roles and permissions", () => {
    expect(roles.map((role) => role.name)).toEqual(["Owner", "Admin", "Member", "Viewer"]);
    expect(permissions).toContain("billing.manage");
    expect(permissions).toContain("users.invite");
    expect(roles.find((role) => role.name === "Viewer")?.permissions).not.toContain("billing.manage");
  });

  it("includes realistic users, invoices, and activity logs", () => {
    expect(users.length).toBeGreaterThanOrEqual(8);
    expect(invoices.some((invoice) => invoice.status === "paid")).toBe(true);
    expect(activityLogs.some((activity) => activity.action.includes("invited"))).toBe(true);
  });

  it("formats revenue like a US-focused SaaS product", () => {
    expect(formatCurrency(12950)).toBe("$12,950");
  });

  it("reports Supabase as optional until credentials are provided", () => {
    expect(getSupabaseStatus({})).toEqual({
      enabled: false,
      message: "Demo mode: add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to connect Supabase."
    });
  });
});
