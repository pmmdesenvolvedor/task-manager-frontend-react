export type Task = {
  id: string;
  title: string;
  description: string;
  done: boolean;
  createdAt: string;
  userId?: string;
};

export type PaginatedTasks = {
  data: Task[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
};

export type CreateTaskInput = {
  title: string;
  description: string;
};

export type UpdateTaskInput = {
  title?: string;
  description?: string;
  done?: boolean;
};

export type TaskFilters = {
  page?: number;
  limit?: number;
  done?: boolean;
  search?: string;
  sortBy?: "createdAt" | "title";
  order?: "asc" | "desc";
};
