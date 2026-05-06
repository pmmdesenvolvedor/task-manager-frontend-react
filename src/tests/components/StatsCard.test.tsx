import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Badge } from "@/components/ui/Badge";
import { StatsCard } from "@/components/dashboard/StatsCard";

// Mock styled-components for tests
vi.mock("styled-components", async () => {
  const actual = await vi.importActual<typeof import("styled-components")>("styled-components");
  return actual;
});

describe("Badge", () => {
  it("renders with text", () => {
    render(<Badge>Pendente</Badge>);
    expect(screen.getByText("Pendente")).toBeTruthy();
  });

  it("renders dot when dot prop is true", () => {
    const { container } = render(<Badge dot>Status</Badge>);
    expect(container.querySelector(".dot")).toBeTruthy();
  });

  it("renders success variant", () => {
    render(<Badge variant="success">Concluída</Badge>);
    expect(screen.getByText("Concluída")).toBeTruthy();
  });

  it("renders danger variant", () => {
    render(<Badge variant="danger">Erro</Badge>);
    expect(screen.getByText("Erro")).toBeTruthy();
  });
});

describe("StatsCard", () => {
  const defaultProps = {
    title: "Total de Tarefas",
    value: 42,
    icon: <span data-testid="icon">📋</span>,
  };

  it("renders title and value", () => {
    render(<StatsCard {...defaultProps} />);
    expect(screen.getByText("Total de Tarefas")).toBeTruthy();
    expect(screen.getByText("42")).toBeTruthy();
  });

  it("renders subtitle when provided", () => {
    render(<StatsCard {...defaultProps} subtitle="No seu workspace" />);
    expect(screen.getByText("No seu workspace")).toBeTruthy();
  });

  it("renders positive trend", () => {
    render(<StatsCard {...defaultProps} trend={15} />);
    expect(screen.getByText(/15%/)).toBeTruthy();
    expect(screen.getByText(/▲/)).toBeTruthy();
  });

  it("renders negative trend", () => {
    render(<StatsCard {...defaultProps} trend={-10} />);
    expect(screen.getByText(/10%/)).toBeTruthy();
    expect(screen.getByText(/▼/)).toBeTruthy();
  });

  it("renders icon", () => {
    render(<StatsCard {...defaultProps} />);
    expect(screen.getByTestId("icon")).toBeTruthy();
  });

  it("renders string value", () => {
    render(<StatsCard {...defaultProps} value="87%" />);
    expect(screen.getByText("87%")).toBeTruthy();
  });
});
