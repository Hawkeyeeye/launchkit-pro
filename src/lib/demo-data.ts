import type {
  ActivityLog,
  ComponentInventoryItem,
  Invoice,
  Metric,
  Permission,
  RevenuePoint,
  Role,
  UsagePoint,
  User
} from "./types";

export const permissions: Permission[] = [
  "dashboard.view",
  "users.view",
  "users.invite",
  "users.manage",
  "roles.view",
  "roles.manage",
  "analytics.view",
  "billing.view",
  "billing.manage",
  "settings.view",
  "settings.manage"
];

export const roles: Role[] = [
  {
    name: "Owner",
    description: "Full workspace control including billing, roles, and security settings.",
    seats: 1,
    permissions
  },
  {
    name: "Admin",
    description: "Manages users, roles, analytics, and operational settings.",
    seats: 3,
    permissions: permissions.filter((permission) => permission !== "billing.manage")
  },
  {
    name: "Member",
    description: "Can view dashboards and customer data without changing workspace policy.",
    seats: 12,
    permissions: ["dashboard.view", "users.view", "analytics.view", "billing.view", "settings.view"]
  },
  {
    name: "Viewer",
    description: "Read-only access for clients, finance, and external stakeholders.",
    seats: 6,
    permissions: ["dashboard.view", "users.view", "analytics.view", "settings.view"]
  }
];

export const users: User[] = [
  {
    id: "usr_001",
    name: "Maya Chen",
    email: "maya@northstar.ai",
    role: "Owner",
    status: "active",
    company: "Northstar AI",
    location: "San Francisco, US",
    lastSeen: "2 minutes ago",
    joinedAt: "Jan 12, 2026",
    avatar: "MC",
    mrr: 249
  },
  {
    id: "usr_002",
    name: "Ethan Brooks",
    email: "ethan@northstar.ai",
    role: "Admin",
    status: "active",
    company: "Northstar AI",
    location: "Austin, US",
    lastSeen: "12 minutes ago",
    joinedAt: "Jan 18, 2026",
    avatar: "EB",
    mrr: 149
  },
  {
    id: "usr_003",
    name: "Priya Shah",
    email: "priya@brightdesk.io",
    role: "Admin",
    status: "active",
    company: "BrightDesk",
    location: "New York, US",
    lastSeen: "35 minutes ago",
    joinedAt: "Feb 03, 2026",
    avatar: "PS",
    mrr: 199
  },
  {
    id: "usr_004",
    name: "Jon Bell",
    email: "jon@orbitcrm.com",
    role: "Member",
    status: "invited",
    company: "Orbit CRM",
    location: "London, UK",
    lastSeen: "Invite sent",
    joinedAt: "Mar 09, 2026",
    avatar: "JB",
    mrr: 99
  },
  {
    id: "usr_005",
    name: "Avery Stone",
    email: "avery@metriclab.co",
    role: "Member",
    status: "active",
    company: "MetricLab",
    location: "Denver, US",
    lastSeen: "1 hour ago",
    joinedAt: "Mar 22, 2026",
    avatar: "AS",
    mrr: 129
  },
  {
    id: "usr_006",
    name: "Sofia Rivera",
    email: "sofia@launchlane.app",
    role: "Viewer",
    status: "active",
    company: "LaunchLane",
    location: "Miami, US",
    lastSeen: "3 hours ago",
    joinedAt: "Apr 05, 2026",
    avatar: "SR",
    mrr: 79
  },
  {
    id: "usr_007",
    name: "Daniel Kim",
    email: "daniel@clearops.dev",
    role: "Member",
    status: "suspended",
    company: "ClearOps",
    location: "Seattle, US",
    lastSeen: "May 18, 2026",
    joinedAt: "Apr 18, 2026",
    avatar: "DK",
    mrr: 0
  },
  {
    id: "usr_008",
    name: "Nora Hayes",
    email: "nora@flowbase.co",
    role: "Viewer",
    status: "active",
    company: "Flowbase",
    location: "Toronto, CA",
    lastSeen: "Yesterday",
    joinedAt: "May 01, 2026",
    avatar: "NH",
    mrr: 59
  }
];

export const metrics: Metric[] = [
  { label: "MRR", value: "$42,860", change: "+18.4%", trend: "up", accent: "blue" },
  { label: "Active users", value: "12,940", change: "+9.2%", trend: "up", accent: "green" },
  { label: "Churn", value: "2.1%", change: "-0.8%", trend: "down", accent: "amber" },
  { label: "API usage", value: "8.6M", change: "+24.1%", trend: "up", accent: "violet" }
];

export const revenue: RevenuePoint[] = [
  { month: "Jan", revenue: 18600, users: 6800, churn: 3.1 },
  { month: "Feb", revenue: 21400, users: 7350, churn: 2.8 },
  { month: "Mar", revenue: 26800, users: 8420, churn: 2.7 },
  { month: "Apr", revenue: 32250, users: 9640, churn: 2.4 },
  { month: "May", revenue: 37500, users: 11080, churn: 2.2 },
  { month: "Jun", revenue: 42860, users: 12940, churn: 2.1 }
];

export const planDistribution = [
  { name: "Starter", value: 42 },
  { name: "Pro", value: 38 },
  { name: "Agency", value: 20 }
];

export const usage: UsagePoint[] = [
  { name: "API requests", value: 8600000, limit: 10000000 },
  { name: "Storage", value: 680, limit: 1000 },
  { name: "Seats", value: 22, limit: 30 },
  { name: "Projects", value: 17, limit: 25 }
];

export const invoices: Invoice[] = [
  { id: "INV-2038", customer: "Northstar AI", amount: 249, status: "paid", date: "Jun 01, 2026", plan: "Agency" },
  { id: "INV-2037", customer: "BrightDesk", amount: 199, status: "paid", date: "May 28, 2026", plan: "Pro" },
  { id: "INV-2036", customer: "Orbit CRM", amount: 99, status: "open", date: "May 24, 2026", plan: "Starter" },
  { id: "INV-2035", customer: "MetricLab", amount: 129, status: "paid", date: "May 21, 2026", plan: "Pro" },
  { id: "INV-2034", customer: "ClearOps", amount: 79, status: "failed", date: "May 18, 2026", plan: "Starter" }
];

export const activityLogs: ActivityLog[] = [
  { id: "act_001", actor: "Maya Chen", action: "invited", target: "Jon Bell to Orbit CRM", time: "5 min ago", tone: "success" },
  { id: "act_002", actor: "Stripe webhook", action: "marked invoice paid for", target: "BrightDesk", time: "18 min ago", tone: "info" },
  { id: "act_003", actor: "Ethan Brooks", action: "changed role for", target: "Sofia Rivera", time: "42 min ago", tone: "warning" },
  { id: "act_004", actor: "System", action: "flagged failed payment for", target: "ClearOps", time: "1 hr ago", tone: "danger" },
  { id: "act_005", actor: "Priya Shah", action: "exported user report for", target: "May cohort", time: "2 hrs ago", tone: "info" }
];

export const componentInventory: ComponentInventoryItem[] = [
  { name: "Primary Button", category: "Core", description: "Primary action button with loading and icon support." },
  { name: "Secondary Button", category: "Core", description: "Low-emphasis button for secondary actions." },
  { name: "Ghost Button", category: "Core", description: "Chrome-light action for toolbars and tables." },
  { name: "Danger Button", category: "Core", description: "Destructive action button with clear contrast." },
  { name: "Icon Button", category: "Core", description: "Square icon-only control with tooltip-ready labels." },
  { name: "Text Input", category: "Forms", description: "Label, hint, validation, and dark mode support." },
  { name: "Search Input", category: "Forms", description: "Search field for tables and command areas." },
  { name: "Select", category: "Forms", description: "Native select wrapper with consistent sizing." },
  { name: "Checkbox", category: "Forms", description: "Accessible checkbox pattern for rows and forms." },
  { name: "Switch", category: "Forms", description: "Binary toggle for settings and dark mode." },
  { name: "Textarea", category: "Forms", description: "Multi-line field for notes and descriptions." },
  { name: "Form Field", category: "Forms", description: "Reusable label, hint, error, and control layout." },
  { name: "Sidebar", category: "Navigation", description: "Responsive dashboard navigation." },
  { name: "Topbar", category: "Navigation", description: "Search, actions, theme toggle, notifications, profile." },
  { name: "Mobile Drawer", category: "Navigation", description: "Slide-out navigation for smaller screens." },
  { name: "Breadcrumbs", category: "Navigation", description: "Page hierarchy labels for inner pages." },
  { name: "Tabs", category: "Navigation", description: "Segmented content switching." },
  { name: "User Menu", category: "Navigation", description: "Profile actions and demo role display." },
  { name: "Data Table", category: "Data", description: "Responsive admin table with status cells." },
  { name: "Table Toolbar", category: "Data", description: "Search, filters, export, and actions." },
  { name: "Pagination", category: "Data", description: "Page controls for larger resources." },
  { name: "Sortable Header", category: "Data", description: "Header affordance for table sorting." },
  { name: "Filter Bar", category: "Data", description: "Compact filter controls for role/status plans." },
  { name: "Empty State", category: "Feedback", description: "Useful zero-data state with action." },
  { name: "Alert", category: "Feedback", description: "Info, success, warning, and danger messages." },
  { name: "Toast Notice", category: "Feedback", description: "Inline simulated toast pattern." },
  { name: "Skeleton", category: "Feedback", description: "Loading placeholder for cards and tables." },
  { name: "Modal", category: "Feedback", description: "Dialog for invites and confirmations." },
  { name: "Drawer", category: "Feedback", description: "Side panel for detail workflows." },
  { name: "Progress Bar", category: "Feedback", description: "Usage and completion meter." },
  { name: "Stat Card", category: "Dashboard", description: "KPI tile with trend and accent color." },
  { name: "Revenue Chart", category: "Dashboard", description: "Monthly revenue trend chart." },
  { name: "Plan Donut", category: "Dashboard", description: "Subscription mix visualization." },
  { name: "Activity Feed", category: "Dashboard", description: "Recent workspace events." },
  { name: "Usage Meter", category: "Dashboard", description: "Limit tracking for SaaS quotas." },
  { name: "Metric Grid", category: "Dashboard", description: "Responsive dashboard metric layout." },
  { name: "Avatar", category: "Users", description: "Initials avatar with color-safe fallback." },
  { name: "Role Badge", category: "Users", description: "Role display with permission meaning." },
  { name: "Status Badge", category: "Users", description: "Active, invited, suspended states." },
  { name: "User Detail Header", category: "Users", description: "Profile summary for admin detail pages." },
  { name: "Invite User Modal", category: "Users", description: "Demo invite form and success state." },
  { name: "Permission Matrix", category: "Users", description: "Role-by-permission comparison grid." },
  { name: "Plan Card", category: "Billing", description: "Current plan and upgrade action." },
  { name: "Invoice Table", category: "Billing", description: "Billing history with status and totals." },
  { name: "Payment Method Card", category: "Billing", description: "Card preview and update action." },
  { name: "Subscription Status", category: "Billing", description: "Trial, active, past due messaging." },
  { name: "Billing Usage Meter", category: "Billing", description: "Quota use tied to plan limits." },
  { name: "Pricing Toggle", category: "Billing", description: "Monthly/annual billing switch." },
  { name: "Card", category: "Core", description: "Base surface with header/body/footer slots." },
  { name: "Badge", category: "Core", description: "Compact label with semantic variants." },
  { name: "Divider", category: "Core", description: "Subtle content separation." },
  { name: "Dropdown", category: "Core", description: "Action menu for tables and headers." },
  { name: "Tooltip", category: "Core", description: "Accessible hover/focus helper text." },
  { name: "Command Item", category: "Core", description: "Search/action row for command menus." }
];
