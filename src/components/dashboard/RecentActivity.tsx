"use client";
import styled from "styled-components";
import { theme } from "@/styles/theme";
import { Badge } from "@/components/ui/Badge";
import type { Task } from "@/types/task";
import { formatRelativeDate, truncateText } from "@/lib/utils";
import Link from "next/link";

interface RecentActivityProps {
  tasks: Task[];
}

const Card = styled.div`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.xl};
  padding: 1.5rem;
  box-shadow: ${theme.shadows.card};
`;

const CardTitle = styled.h3`
  font-size: ${theme.typography.fontSizes.base};
  font-weight: ${theme.typography.fontWeights.semibold};
  color: ${theme.colors.text};
  margin-bottom: 0.25rem;
`;

const CardSubtitle = styled.p`
  font-size: ${theme.typography.fontSizes.xs};
  color: ${theme.colors.textMuted};
  margin-bottom: 1.25rem;
`;

const TaskList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0;
`;

const TaskItem = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.875rem;
  padding: 0.875rem 0;
  border-bottom: 1px solid ${theme.colors.border};
  transition: all ${theme.transitions.fast};

  &:last-child { border-bottom: none; }

  &:hover {
    padding-left: 0.25rem;
  }
`;

const TaskIcon = styled.div<{ $done: boolean }>`
  width: 36px;
  height: 36px;
  border-radius: ${theme.radii.md};
  background: ${({ $done }) => ($done ? theme.colors.successBg : theme.colors.primaryGlow)};
  border: 1px solid ${({ $done }) => ($done ? theme.colors.success + "30" : theme.colors.primary + "30")};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: ${({ $done }) => ($done ? theme.colors.success : theme.colors.primary)};
`;

const TaskContent = styled.div`
  flex: 1;
  min-width: 0;
`;

const TaskTitle = styled.p`
  font-size: ${theme.typography.fontSizes.sm};
  font-weight: ${theme.typography.fontWeights.medium};
  color: ${theme.colors.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const TaskMeta = styled.p`
  font-size: ${theme.typography.fontSizes.xs};
  color: ${theme.colors.textMuted};
  margin-top: 0.125rem;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 2rem;
  color: ${theme.colors.textMuted};
  font-size: ${theme.typography.fontSizes.sm};
`;

export function RecentActivity({ tasks }: RecentActivityProps) {
  const recent = [...tasks]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 6);

  return (
    <Card>
      <CardTitle>Atividade Recente</CardTitle>
      <CardSubtitle>Últimas tarefas criadas ou atualizadas</CardSubtitle>
      {recent.length === 0 ? (
        <EmptyState>Nenhuma tarefa ainda. Crie a primeira!</EmptyState>
      ) : (
        <TaskList>
          {recent.map((task) => (
            <TaskItem key={task.id} href={`/tasks/${task.id}`}>
              <TaskIcon $done={task.done}>
                {task.done ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                )}
              </TaskIcon>
              <TaskContent>
                <TaskTitle title={task.title}>{truncateText(task.title, 40)}</TaskTitle>
                <TaskMeta>{formatRelativeDate(task.createdAt)}</TaskMeta>
              </TaskContent>
              <Badge variant={task.done ? "success" : "primary"} dot>
                {task.done ? "Concluída" : "Pendente"}
              </Badge>
            </TaskItem>
          ))}
        </TaskList>
      )}
    </Card>
  );
}
