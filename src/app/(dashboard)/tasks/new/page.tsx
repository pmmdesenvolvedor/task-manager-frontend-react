"use client";
import styled from "styled-components";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { theme } from "@/styles/theme";
import { TaskForm } from "@/components/tasks/TaskForm";
import { Toast } from "@/components/ui/Toast";
import { Button } from "@/components/ui/Button";
import { useCreateTask } from "@/hooks/useTasks";
import { getErrorMessage } from "@/lib/utils";
import type { CreateTaskInput, UpdateTaskInput } from "@/types/task";
import Link from "next/link";

const Wrapper = styled.div`
  max-width: 640px;
  margin: 0 auto;
`;

const BackRow = styled.div`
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
  margin-bottom: 1.75rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid ${theme.colors.border};
`;

const CardTitle = styled.h2`
  font-size: ${theme.typography.fontSizes.xl};
  font-weight: ${theme.typography.fontWeights.semibold};
  color: ${theme.colors.text};
  margin-bottom: 0.25rem;
`;

const CardSubtitle = styled.p`
  font-size: ${theme.typography.fontSizes.sm};
  color: ${theme.colors.textMuted};
`;

export default function NewTaskPage() {
  const router = useRouter();
  const create = useCreateTask();
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const handleSubmit = async (data: CreateTaskInput | UpdateTaskInput) => {
    try {
      await create.mutateAsync(data as CreateTaskInput);
      setToast({ msg: "Tarefa criada com sucesso!", type: "success" });
      setTimeout(() => router.push("/tasks"), 1200);
    } catch (err) {
      setToast({ msg: getErrorMessage(err), type: "error" });
    }
  };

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
          Voltar para tarefas
        </Button>
      </BackRow>

      <Card>
        <CardHeader>
          <CardTitle>Nova Tarefa</CardTitle>
          <CardSubtitle>Preencha os campos abaixo para criar uma nova tarefa.</CardSubtitle>
        </CardHeader>
        <TaskForm onSubmit={handleSubmit} isLoading={create.isPending} />
      </Card>
    </Wrapper>
  );
}
