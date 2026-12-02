import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { PartsExplorer } from "@/components/site/PartsExplorer";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children }: { children: ReactNode }) => <span>{children}</span>,
}));
vi.mock("@/lib/i18n/context", () => ({
  useT: () => ({ t: (text: string) => text }),
}));

afterEach(() => {
  cleanup();
  delete window.__lovableEvents;
});

describe("excavator node selection analytics", () => {
  it("reveals matching parts on hover and tracks the selection only once across hover and click", () => {
    const track = vi.fn(() => null);
    window.__lovableEvents = { track };
    render(<PartsExplorer />);
    const node = screen.getByRole("button", { name: "Гидравлика" });
    fireEvent.mouseEnter(node);
    expect(node).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("heading", { name: "Гидравлика" })).toBeInTheDocument();
    expect(track).toHaveBeenCalledExactlyOnceWith("project.excavator_node_selected", { node_id: "hydraulics" });
    fireEvent.click(node);
    expect(track).toHaveBeenCalledTimes(1);
  });

  it("opens the undercarriage node on keyboard focus", () => {
    render(<PartsExplorer />);
    const node = screen.getByRole("button", { name: "Ходовая часть" });
    fireEvent.focus(node);
    expect(node).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("heading", { name: "Ходовая часть" })).toBeInTheDocument();
  });

  it("tracks the selected node without tracking the initial render or reselecting it", () => {
    const track = vi.fn(() => null);
    window.__lovableEvents = { track };
    render(<PartsExplorer />);
    expect(track).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Гидравлика" }));
    expect(track).toHaveBeenCalledExactlyOnceWith("project.excavator_node_selected", { node_id: "hydraulics" });

    fireEvent.click(screen.getByRole("button", { name: "Гидравлика" }));
    expect(track).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: "Двигатель и фильтры" }));
    expect(track).toHaveBeenLastCalledWith("project.excavator_node_selected", { node_id: "engine" });
    expect(track).toHaveBeenCalledTimes(2);
  });

  it("allows node selection when the analytics runtime or track method is absent", () => {
    render(<PartsExplorer />);
    fireEvent.click(screen.getByRole("button", { name: "Гидравлика" }));
    expect(screen.getByRole("button", { name: "Гидравлика" })).toHaveAttribute("aria-pressed", "true");

    window.__lovableEvents = {};
    fireEvent.click(screen.getByRole("button", { name: "Ходовая часть" }));
    expect(screen.getByRole("button", { name: "Ходовая часть" })).toHaveAttribute("aria-pressed", "true");
  });
});