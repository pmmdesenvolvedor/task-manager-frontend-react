import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { TaskCard } from "@/components/tasks/TaskCard";
import type { Task } from "@/types/task";

// Mock Next.js Link
vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

const mockTask: Task = {
  id: "task-1",
  title: "Implementar autenticação JWT",
  description: "Criar middleware de autenticação com tokens JWT",
  done: false,
  createdAt: "2024-01-15T10:00:00.000Z",
  userId: "user-1",
};

const mockDoneTask: Task = {
  ...mockTask,
  id: "task-2",
  done: true,
};

describe("TaskCard", () => {
  const defaultProps = {
    onToggle: vi.fn(),
    onDelete: vi.fn(),
  };

  it("renders task title and description", () => {
    render(<TaskCard task={mockTask} {...defaultProps} />);
    expect(screen.getByText("Implementar autenticação JWT")).toBeTruthy();
    expect(screen.getByText(/Criar middleware de autenticação com tokens JWT/)).toBeTruthy();
  });

  it("shows 'Pendente' badge for incomplete task", () => {
    render(<TaskCard task={mockTask} {...defaultProps} />);
    expect(screen.getByText("Pendente")).toBeTruthy();
  });

  it("shows 'Concluída' badge for done task", () => {
    render(<TaskCard task={mockDoneTask} {...defaultProps} />);
    expect(screen.getByText("Concluída")).toBeTruthy();
  });

  it("calls onToggle with correct args when checkbox clicked", () => {
    const onToggle = vi.fn();
    render(<TaskCard task={mockTask} {...defaultProps} onToggle={onToggle} />);
    const checkbox = screen.getByRole("button", { name: /marcar como concluída/i });
    fireEvent.click(checkbox);
    expect(onToggle).toHaveBeenCalledWith("task-1", true);
  });

  it("calls onToggle to reopen when task is done", () => {
    const onToggle = vi.fn();
    render(<TaskCard task={mockDoneTask} {...defaultProps} onToggle={onToggle} />);
    const checkbox = screen.getByRole("button", { name: /marcar como pendente/i });
    fireEvent.click(checkbox);
    expect(onToggle).toHaveBeenCalledWith("task-2", false);
  });

  it("calls onDelete when delete button clicked", () => {
    const onDelete = vi.fn();
    render(<TaskCard task={mockTask} {...defaultProps} onDelete={onDelete} />);
    const deleteBtn = screen.getByText("Excluir");
    fireEvent.click(deleteBtn);
    expect(onDelete).toHaveBeenCalledWith("task-1");
  });

  it("renders edit link with correct href", () => {
    render(<TaskCard task={mockTask} {...defaultProps} />);
    const editLinks = screen.getAllByRole("link");
    const taskLink = editLinks.find((el) => el.getAttribute("href") === "/tasks/task-1");
    expect(taskLink).toBeTruthy();
  });

  it("shows loading spinner on delete button when isDeleting", () => {
    render(<TaskCard task={mockTask} {...defaultProps} isDeleting />);
    // In loading state, the spinner is rendered inside the button
    const spinner = document.querySelector(".spinner");
    expect(spinner).toBeTruthy();
  });

  it("disables toggle checkbox when isToggling", () => {
    render(<TaskCard task={mockTask} {...defaultProps} isToggling />);
    const checkbox = screen.getByRole("button", { name: /marcar como concluída/i });
    expect(checkbox).toBeDisabled();
  });
});
