import { http, HttpResponse } from "msw";
import type { Task, PaginatedTasks } from "@/types/task";

const BASE_URL = "http://localhost:3000";

export const mockTask: Task = {
  id: "task-1",
  title: "Tarefa de Teste",
  description: "Descrição da tarefa de teste",
  done: false,
  createdAt: new Date("2024-01-15T10:00:00Z").toISOString(),
  userId: "user-1",
};

export const mockTask2: Task = {
  id: "task-2",
  title: "Outra Tarefa",
  description: "Segunda tarefa para testes",
  done: true,
  createdAt: new Date("2024-01-16T10:00:00Z").toISOString(),
  userId: "user-1",
};

export const mockPaginatedTasks: PaginatedTasks = {
  data: [mockTask, mockTask2],
  meta: {
    page: 1,
    limit: 10,
    total: 2,
    totalPages: 1,
    hasNextPage: false,
    hasPreviousPage: false,
  },
};

export const handlers = [
  http.post(`${BASE_URL}/auth/login`, async () => {
    return HttpResponse.json({ token: "fake-jwt-token.eyJzdWIiOiJ1c2VyLTEiLCJlbWFpbCI6InRlc3RlQGV4YW1wbGUuY29tIn0.sig" });
  }),

  http.post(`${BASE_URL}/users`, async () => {
    return HttpResponse.json({}, { status: 201 });
  }),

  http.get(`${BASE_URL}/tasks`, () => {
    return HttpResponse.json(mockPaginatedTasks);
  }),

  http.get(`${BASE_URL}/tasks/:id`, ({ params }) => {
    if (params.id === "task-1") {
      return HttpResponse.json(mockTask);
    }
    return HttpResponse.json({ message: "Task not found" }, { status: 404 });
  }),

  http.post(`${BASE_URL}/tasks`, async ({ request }) => {
    const body = await request.json() as { title: string; description: string };
    const newTask: Task = {
      id: "task-new",
      title: body.title,
      description: body.description,
      done: false,
      createdAt: new Date().toISOString(),
      userId: "user-1",
    };
    return HttpResponse.json(newTask, { status: 201 });
  }),

  http.put(`${BASE_URL}/tasks/:id`, async ({ params, request }) => {
    const body = await request.json() as Partial<Task>;
    return HttpResponse.json({ ...mockTask, ...body, id: params.id });
  }),

  http.delete(`${BASE_URL}/tasks/:id`, () => {
    return new HttpResponse(null, { status: 204 });
  }),
];
