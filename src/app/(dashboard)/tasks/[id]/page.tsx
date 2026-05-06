"use client";
import styled from "styled-components";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { theme } from "@/styles/theme";
import { TaskForm } from "@/components/tasks/TaskForm";
import { Toast } from "@/components/ui/Toast";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { Badge } from "@/components/ui/Badge";
import { useTask, useUpdateTask, useDeleteTask } from "@/hooks/useTasks";
import { getErrorMessage, formatDate } from "@/lib/utils";
import Link from "next/link";
import type { UpdateTaskInput } from "@/types/task";

const Wrapper = styled.div`
  max-width: 640px;
  margin: 0 auto;
`;

const BackRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
`;

const Card = styled.div`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.xl};
  padding: 2rem;
  box-shadow: ${theme.shadows.card};
`;

const CardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.75rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid ${theme.colors.border};
`;

const CardTitleArea = styled.div``;

const CardTitle = styled.h2`
  font-size: ${theme.typography.fontSizes.xl};
  font-weight: ${theme.typography.fontWeights.semibold};
  color: ${theme.colors.text};
  margin-bottom: 0.25rem;
`;

const CardMeta = styled.p`
  font-size: ${theme.typography.fontSizes.xs};
  color: ${theme.colors.textMuted};
`;

const NotFound = styled.div`
  text-align: center;
  padding: 4rem;
  color: ${theme.colors.textMuted};
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.xl};
`;

export default function TaskDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = params;
  const router = useRouter();
  const { data: task, isLoading } = useTask(id);
  const update = useUpdateTask();
  const remove = useDeleteTask();
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const handleSubmit = async (data: UpdateTaskInput) => {
    try {
      await update.mutateAsync({ id, data });
      setToast({ msg: "Tarefa atualizada com sucesso!", type: "success" });
    } catch (err) {
      setToast({ msg: getErrorMessage(err), type: "error" });
    }
  };

  const handleDelete = async () => {
    try {
      await remove.mutateAsync(id);
      setToast({ msg: "Tarefa excluída!", type: "success" });
      setTimeout(() => router.push("/tasks"), 1200);
    } catch (err) {
      setToast({ msg: getErrorMessage(err), type: "error" });
    }
  };

  if (isLoading) return <Spinner fullPage />;

  if (!task) {
    return (
      <NotFound>
        <p>Tarefa não encontrada.</p>
        <Button as={Link as React.ElementType} href="/tasks" style={{ marginTop: "1rem" }}>
          Voltar para tarefas
        </Button>
      </NotFound>
    );
  }

  return (
    <Wrapper>
      {toast && (
        <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />
      )}
      <BackRow>
        <Button
          variant="ghost"
          size="sm"
          as={Link as React.ElementType}
          href="/tasks"
          icon={
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          }
        >
          Voltar
        </Button>
        <Button
          variant="danger"
          size="sm"
          onClick={handleDelete}
          loading={remove.isPending}
        >
          Excluir Tarefa
        </Button>
      </BackRow>

      <Card>
        <CardHeader>
          <CardTitleArea>
            <CardTitle>Editar Tarefa</CardTitle>
            <CardMeta>Criada em {formatDate(task.createdAt)}</CardMeta>
          </CardTitleArea>
          <Badge variant={task.done ? "success" : "primary"} dot>
            {task.done ? "Concluída" : "Pendente"}
          </Badge>
        </CardHeader>
        <TaskForm task={task} onSubmit={handleSubmit} isLoading={update.isPending} />
      </Card>
    </Wrapper>
  );
}
