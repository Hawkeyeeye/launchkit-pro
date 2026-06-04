import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import App from "../App";

function renderApp(initialPath = "/login") {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <App />
    </MemoryRouter>
  );
}

describe("sellable product flow", () => {
  it("lets buyers enter the demo dashboard from login", async () => {
    renderApp("/login");
    await userEvent.click(screen.getByRole("button", { name: /use demo workspace/i }));
    expect(await screen.findByRole("heading", { name: /dashboard overview/i })).toBeInTheDocument();
    expect(screen.getByText("MRR")).toBeInTheDocument();
  });

  it("redirects protected dashboard routes to login before demo auth", () => {
    renderApp("/dashboard");
    expect(screen.getByRole("heading", { name: /launch your admin panel/i })).toBeInTheDocument();
  });

  it("shows the core buyer pages after demo login", async () => {
    renderApp("/login");
    await userEvent.click(screen.getByRole("button", { name: /use demo workspace/i }));

    await userEvent.click(await screen.findByRole("link", { name: /users/i }));
    expect(await screen.findByRole("heading", { name: /users/i })).toBeInTheDocument();
    expect(screen.getByText("Maya Chen")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("link", { name: /roles/i }));
    expect(await screen.findByRole("heading", { name: /roles and permissions/i })).toBeInTheDocument();
    expect(screen.getByText("billing.manage")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("link", { name: /analytics/i }));
    expect(await screen.findByRole("heading", { name: /analytics/i })).toBeInTheDocument();

    await userEvent.click(screen.getByRole("link", { name: /billing/i }));
    expect(await screen.findByRole("heading", { name: /billing/i })).toBeInTheDocument();
    expect(screen.getByText("INV-2038")).toBeInTheDocument();
  });

  it("shows at least 50 components in the showcase", async () => {
    renderApp("/login");
    await userEvent.click(screen.getByRole("button", { name: /use demo workspace/i }));
    await userEvent.click(await screen.findByRole("link", { name: /components/i }));
    expect(await screen.findByText("54 reusable components")).toBeInTheDocument();
  });

  it("toggles dark mode on the dashboard shell", async () => {
    renderApp("/login");
    await userEvent.click(screen.getByRole("button", { name: /use demo workspace/i }));
    await userEvent.click(await screen.findByRole("switch", { name: /toggle dark mode/i }));
    await waitFor(() => expect(document.documentElement).toHaveClass("dark"));
  });
});
