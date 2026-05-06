import { describe, it, expect } from "vitest";
import {
  formatDate,
  formatRelativeDate,
  getTaskStatusLabel,
  getTasksStats,
  truncateText,
  getErrorMessage,
} from "@/lib/utils";
import type { Task } from "@/types/task";

const makeTask = (overrides: Partial<Task> = {}): Task => ({
  id: "task-1",
  title: "Tarefa",
  description: "Desc",
  done: false,
  createdAt: "2024-06-15T10:00:00.000Z",
  ...overrides,
});

describe("formatDate", () => {
  it("formats ISO date to pt-BR format", () => {
    const result = formatDate("2024-01-15T10:00:00.000Z");
    expect(result).toContain("jan");
    expect(result).toContain("2024");
  });
});

describe("formatRelativeDate", () => {
  it("returns 'agora mesmo' for very recent dates", () => {
    const now = new Date().toISOString();
    expect(formatRelativeDate(now)).toBe("agora mesmo");
  });

  it("returns days ago for older dates", () => {
    const threeDaysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString();
    expect(formatRelativeDate(threeDaysAgo)).toBe("há 3 dias");
  });

  it("returns 'ontem' for yesterday", () => {
    const yesterday = new Date(Date.now() - 25 * 60 * 60 * 1000).toISOString();
    expect(formatRelativeDate(yesterday)).toBe("ontem");
  });
});

describe("getTaskStatusLabel", () => {
  it("returns 'Concluída' for done task", () => {
    expect(getTaskStatusLabel(true)).toBe("Concluída");
  });

  it("returns 'Pendente' for pending task", () => {
    expect(getTaskStatusLabel(false)).toBe("Pendente");
  });
});

describe("getTasksStats", () => {
  it("returns correct stats for empty array", () => {
    const stats = getTasksStats([]);
    expect(stats.total).toBe(0);
    expect(stats.done).toBe(0);
    expect(stats.pending).toBe(0);
    expect(stats.completionRate).toBe(0);
  });

  it("calculates stats correctly", () => {
    const tasks = [
      makeTask({ done: true }),
      makeTask({ done: true }),
      makeTask({ done: false }),
      makeTask({ done: false }),
    ];
    const stats = getTasksStats(tasks);
    expect(stats.total).toBe(4);
    expect(stats.done).toBe(2);
    expect(stats.pending).toBe(2);
    expect(stats.completionRate).toBe(50);
  });

  it("returns 100% completion rate when all done", () => {
    const tasks = [makeTask({ done: true }), makeTask({ done: true })];
    const stats = getTasksStats(tasks);
    expect(stats.completionRate).toBe(100);
  });
});

describe("truncateText", () => {
  it("does not truncate short text", () => {
    expect(truncateText("Hello", 10)).toBe("Hello");
  });

  it("truncates long text with ellipsis", () => {
    const result = truncateText("Hello World", 5);
    expect(result).toBe("Hello…");
    expect(result.length).toBe(6);
  });

  it("does not truncate at exact length", () => {
    expect(truncateText("Hello", 5)).toBe("Hello");
  });
});

describe("getErrorMessage", () => {
  it("extracts message from Axios error", () => {
    const axiosError = {
      response: { data: { message: "Task not found" } },
    };
    expect(getErrorMessage(axiosError)).toBe("Task not found");
  });

  it("extracts message from zod error", () => {
    const zodError = {
      response: { data: { errors: [{ message: "Title is required" }] } },
    };
    expect(getErrorMessage(zodError)).toBe("Title is required");
  });

  it("extracts message from Error instance", () => {
    expect(getErrorMessage(new Error("Something failed"))).toBe("Something failed");
  });

  it("returns default message for unknown errors", () => {
    expect(getErrorMessage(null)).toBe("Ocorreu um erro inesperado");
    expect(getErrorMessage(undefined)).toBe("Ocorreu um erro inesperado");
  });
});
