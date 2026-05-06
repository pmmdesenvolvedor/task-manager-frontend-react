import { api } from "./axios";
import type {
  Task,
  PaginatedTasks,
  CreateTaskInput,
  UpdateTaskInput,
  TaskFilters,
} from "@/types/task";

export const tasksApi = {
  getAll: async (filters: TaskFilters = {}): Promise<PaginatedTasks> => {
    const params = new URLSearchParams();
    if (filters.page) params.set("page", String(filters.page));
    if (filters.limit) params.set("limit", String(filters.limit));
    if (filters.done !== undefined) params.set("done", String(filters.done));
    if (filters.search) params.set("search", filters.search);
    if (filters.sortBy) params.set("sortBy", filters.sortBy);
    if (filters.order) params.set("order", filters.order);

    const response = await api.get<PaginatedTasks>(`/tasks?${params.toString()}`);
    return response.data;
  },

  getById: async (id: string): Promise<Task> => {
    const response = await api.get<Task>(`/tasks/${id}`);
    return response.data;
  },

  create: async (data: CreateTaskInput): Promise<Task> => {
    const response = await api.post<Task>("/tasks", data);
    return response.data;
  },

  update: async (id: string, data: UpdateTaskInput): Promise<Task> => {
    const response = await api.put<Task>(`/tasks/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/tasks/${id}`);
  },
};
