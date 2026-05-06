import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TaskForm } from "@/components/tasks/TaskForm";

describe("TaskForm", () => {
  const defaultProps = {
    onSubmit: vi.fn(),
    isLoading: false,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders create form fields", () => {
    render(<TaskForm {...defaultProps} />);
    expect(screen.getByLabelText("Título")).toBeTruthy();
    expect(screen.getByLabelText("Descrição")).toBeTruthy();
    expect(screen.getByRole("button", { name: /criar tarefa/i })).toBeTruthy();
  });

  it("shows validation errors on empty submit", async () => {
    render(<TaskForm {...defaultProps} />);
    const submitBtn = screen.getByRole("button", { name: /criar tarefa/i });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByText("Título é obrigatório")).toBeTruthy();
      expect(screen.getByText("Descrição é obrigatória")).toBeTruthy();
    });
  });

  it("calls onSubmit with correct data", async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    const user = userEvent.setup();
    render(<TaskForm {...defaultProps} onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText("Título"), "Nova tarefa");
    await user.type(screen.getByLabelText("Descrição"), "Descrição da tarefa");
    await user.click(screen.getByRole("button", { name: /criar tarefa/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalled();
      const firstCallArg = onSubmit.mock.calls[0][0];
      expect(firstCallArg).toMatchObject({
        title: "Nova tarefa",
        description: "Descrição da tarefa",
      });
    });
  });

  it("renders edit form with task data pre-filled", () => {
    const task = {
      id: "task-1",
      title: "Tarefa existente",
      description: "Descrição existente",
      done: false,
      createdAt: new Date().toISOString(),
    };

    render(<TaskForm {...defaultProps} task={task} />);
    const titleInput = screen.getByLabelText("Título") as HTMLInputElement;
    expect(titleInput.value).toBe("Tarefa existente");
  });

  it("shows done toggle in edit mode", () => {
    const task = {
      id: "task-1",
      title: "Tarefa",
      description: "Desc",
      done: true,
      createdAt: new Date().toISOString(),
    };

    render(<TaskForm {...defaultProps} task={task} />);
    const toggle = screen.getByLabelText("Marcar como concluída") as HTMLInputElement;
    expect(toggle.checked).toBe(true);
  });

  it("shows character count for description", async () => {
    const user = userEvent.setup();
    render(<TaskForm {...defaultProps} />);
    const desc = screen.getByLabelText("Descrição");
    await user.type(desc, "abc");
    expect(screen.getByText("3/280")).toBeTruthy();
  });

  it("shows loading state on submit button", () => {
    render(<TaskForm {...defaultProps} isLoading={true} />);
    const btn = screen.getByRole("button", { name: /criar tarefa/i });
    expect(btn).toBeTruthy();
    // In loading state, spinner replaces icon
    expect(screen.queryByText("Criar Tarefa")).toBeTruthy();
  });
});
