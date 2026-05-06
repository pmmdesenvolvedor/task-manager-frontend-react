import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { TaskFiltersBar } from "@/components/tasks/TaskFilters";
import type { TaskFilters } from "@/types/task";

describe("TaskFiltersBar", () => {
  const defaultFilters: TaskFilters = {
    page: 1,
    limit: 12,
    sortBy: "createdAt",
    order: "desc",
  };

  it("renders search input", () => {
    const onChange = vi.fn();
    render(<TaskFiltersBar filters={defaultFilters} onChange={onChange} viewMode="grid" onViewChange={vi.fn()} />);
    expect(screen.getByPlaceholderText("Buscar tarefas...")).toBeTruthy();
  });

  it("renders status filter buttons", () => {
    const onChange = vi.fn();
    render(<TaskFiltersBar filters={defaultFilters} onChange={onChange} viewMode="grid" onViewChange={vi.fn()} />);
    expect(screen.getByRole("button", { name: "Todas" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Pendentes" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Concluídas" })).toBeTruthy();
  });

  it("calls onChange with search value", () => {
    const onChange = vi.fn();
    render(<TaskFiltersBar filters={defaultFilters} onChange={onChange} viewMode="grid" onViewChange={vi.fn()} />);
    const input = screen.getByPlaceholderText("Buscar tarefas...");
    fireEvent.change(input, { target: { value: "teste" } });
    expect(onChange).toHaveBeenCalledWith({ search: "teste", page: 1 });
  });

  it("calls onChange with done=true when 'Concluídas' clicked", () => {
    const onChange = vi.fn();
    render(<TaskFiltersBar filters={defaultFilters} onChange={onChange} viewMode="grid" onViewChange={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: "Concluídas" }));
    expect(onChange).toHaveBeenCalledWith({ done: true, page: 1 });
  });

  it("calls onChange with done=false when 'Pendentes' clicked", () => {
    const onChange = vi.fn();
    render(<TaskFiltersBar filters={defaultFilters} onChange={onChange} viewMode="grid" onViewChange={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: "Pendentes" }));
    expect(onChange).toHaveBeenCalledWith({ done: false, page: 1 });
  });

  it("calls onChange with done=undefined when 'Todas' clicked", () => {
    const onChange = vi.fn();
    render(<TaskFiltersBar filters={{ ...defaultFilters, done: true }} onChange={onChange} viewMode="grid" onViewChange={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: "Todas" }));
    expect(onChange).toHaveBeenCalledWith({ done: undefined, page: 1 });
  });

  it("calls onChange when sort changes", () => {
    const onChange = vi.fn();
    render(<TaskFiltersBar filters={defaultFilters} onChange={onChange} viewMode="grid" onViewChange={vi.fn()} />);
    const select = screen.getByRole("combobox", { name: "Ordenação" });
    fireEvent.change(select, { target: { value: "title-asc" } });
    expect(onChange).toHaveBeenCalledWith({ sortBy: "title", order: "asc" });
  });

  it("clears search when input is cleared", () => {
    const onChange = vi.fn();
    render(
      <TaskFiltersBar filters={{ ...defaultFilters, search: "teste" }} onChange={onChange} viewMode="grid" onViewChange={vi.fn()} />
    );
    const input = screen.getByPlaceholderText("Buscar tarefas...");
    fireEvent.change(input, { target: { value: "" } });
    expect(onChange).toHaveBeenCalledWith({ search: undefined, page: 1 });
  });
});
