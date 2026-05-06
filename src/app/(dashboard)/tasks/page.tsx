"use client";
import styled from "styled-components";
import { useState, useCallback } from "react";
import { theme } from "@/styles/theme";
import { TaskCard } from "@/components/tasks/TaskCard";
import { TaskTable } from "@/components/tasks/TaskTable";
import { TaskFiltersBar } from "@/components/tasks/TaskFilters";
import { Spinner } from "@/components/ui/Spinner";
import { Button } from "@/components/ui/Button";
import { Toast } from "@/components/ui/Toast";
import { SkeletonCard } from "@/components/ui/Skeleton";
import { useTasks, useToggleTask, useDeleteTask } from "@/hooks/useTasks";
import { getErrorMessage } from "@/lib/utils";
import type { TaskFilters } from "@/types/task";
import Link from "next/link";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

const FiltersRow = styled.div`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.xl};
  padding: 1rem 1.25rem;
`;

const TaskGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 1rem;

  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  background: ${theme.colors.surface};
  border: 1px dashed ${theme.colors.border};
  border-radius: ${theme.radii.xl};
`;

const EmptyIcon = styled.div`
  width: 64px;
  height: 64px;
  border-radius: ${theme.radii.xl};
  background: ${theme.colors.primaryGlow};
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  color: ${theme.colors.primary};
`;

const EmptyTitle = styled.h3`
  font-size: ${theme.typography.fontSizes.lg};
  font-weight: ${theme.typography.fontWeights.semibold};
  color: ${theme.colors.text};
  margin-bottom: 0.5rem;
`;

const EmptySubtitle = styled.p`
  font-size: ${theme.typography.fontSizes.sm};
  color: ${theme.colors.textMuted};
  margin-bottom: 1.5rem;
`;

const PaginationRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 0;
`;

const PaginationInfo = styled.p`
  font-size: ${theme.typography.fontSizes.sm};
  color: ${theme.colors.textMuted};
`;

const PaginationControls = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const SkeletonGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 1rem;
`;

const SkeletonWrapper = styled.div`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.xl};
  overflow: hidden;
`;

export default function TasksPage() {
  const [filters, setFilters] = useState<TaskFilters>({
    page: 1,
    limit: 12,
    sortBy: "createdAt",
    order: "desc",
  });
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const { data, isLoading, isFetching } = useTasks(filters);
  const toggle = useToggleTask();
  const remove = useDeleteTask();

  const tasks = data?.data ?? [];
  const meta = data?.meta;

  const handleFiltersChange = useCallback((updates: Partial<TaskFilters>) => {
    setFilters((prev) => ({ ...prev, ...updates }));
  }, []);

  const handleToggle = async (id: string, done: boolean) => {
    try {
      await toggle.mutateAsync({ id, done });
      setToast({ msg: done ? "Tarefa concluída!" : "Tarefa reaberta!", type: "success" });
    } catch (err) {
      setToast({ msg: getErrorMessage(err), type: "error" });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await remove.mutateAsync(id);
      setToast({ msg: "Tarefa excluída.", type: "success" });
    } catch (err) {
      setToast({ msg: getErrorMessage(err), type: "error" });
    }
  };

  return (
    <Wrapper>
      {toast && (
        <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />
      )}

      <FiltersRow>
        <TaskFiltersBar 
          filters={filters} 
          onChange={handleFiltersChange} 
          viewMode={viewMode}
          onViewChange={setViewMode}
        />
      </FiltersRow>

      {isLoading ? (
        <SkeletonGrid>
          {[...Array(6)].map((_, i) => (
            <SkeletonWrapper key={i}>
              <SkeletonCard />
            </SkeletonWrapper>
          ))}
        </SkeletonGrid>
      ) : tasks.length === 0 ? (
        <EmptyState>
          <EmptyIcon>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 11l3 3L22 4" />
              <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
            </svg>
          </EmptyIcon>
          <EmptyTitle>Nenhuma tarefa encontrada</EmptyTitle>
          <EmptySubtitle>
            {filters.search || filters.done !== undefined
              ? "Tente ajustar os filtros para ver mais tarefas."
              : "Crie sua primeira tarefa e comece a organizar seu trabalho!"}
          </EmptySubtitle>
          <Button as={Link as React.ElementType} href="/tasks/new">
            Criar primeira tarefa
          </Button>
        </EmptyState>
      ) : (
        <>
          {viewMode === "grid" ? (
            <TaskGrid>
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={handleToggle}
                  onDelete={handleDelete}
                  isToggling={toggle.isPending}
                  isDeleting={remove.isPending}
                />
              ))}
            </TaskGrid>
          ) : (
            <TaskTable
              tasks={tasks}
              onToggle={handleToggle}
              onDelete={handleDelete}
              isToggling={toggle.isPending}
              isDeleting={remove.isPending}
            />
          )}

          {meta && meta.totalPages > 1 && (
            <PaginationRow>
              <PaginationInfo>
                {meta.total} tarefa{meta.total !== 1 ? "s" : ""} · Página {meta.page} de {meta.totalPages}
              </PaginationInfo>
              <PaginationControls>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={!meta.hasPreviousPage}
                  onClick={() => handleFiltersChange({ page: (filters.page ?? 1) - 1 })}
                >
                  ← Anterior
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={!meta.hasNextPage}
                  onClick={() => handleFiltersChange({ page: (filters.page ?? 1) + 1 })}
                >
                  Próxima →
                </Button>
              </PaginationControls>
            </PaginationRow>
          )}
        </>
      )}
    </Wrapper>
  );
}
