import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Badge, Button, StatCard, Switch, Tabs } from "../components/ui";

describe("ui primitives", () => {
  it("renders button variants and supports icon labels", () => {
    render(<Button variant="primary">Invite user</Button>);
    expect(screen.getByRole("button", { name: /invite user/i })).toHaveClass("bg-brand-600");
  });

  it("renders semantic badge text", () => {
    render(<Badge tone="success">active</Badge>);
    expect(screen.getByText("active")).toHaveClass("text-emerald-700");
  });

  it("toggles switch state through callback", async () => {
    const onChange = vi.fn();
    render(<Switch checked={false} label="Dark mode" onChange={onChange} />);
    await userEvent.click(screen.getByRole("switch", { name: /dark mode/i }));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("changes active tab content", async () => {
    render(
      <Tabs
        tabs={[
          { id: "overview", label: "Overview", content: <p>Overview content</p> },
          { id: "security", label: "Security", content: <p>Security content</p> }
        ]}
      />
    );

    await userEvent.click(screen.getByRole("tab", { name: /security/i }));
    expect(screen.getByText("Security content")).toBeInTheDocument();
  });

  it("shows stat card trend information", () => {
    render(<StatCard label="MRR" value="$42,860" change="+18.4%" trend="up" accent="blue" />);
    expect(screen.getByText("MRR")).toBeInTheDocument();
    expect(screen.getByText("+18.4%")).toHaveClass("text-emerald-600");
  });
});
