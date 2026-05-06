"use client";
import styled from "styled-components";
import Link from "next/link";
import { theme } from "@/styles/theme";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Task } from "@/types/task";
import { formatDate, truncateText } from "@/lib/utils";

interface TaskCardProps {
  task: Task;
  onToggle: (id: string, done: boolean) => void;
  onDelete: (id: string) => void;
  isToggling?: boolean;
  isDeleting?: boolean;
}

const Card = styled.div`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.xl};
  padding: 1.25rem;
  transition: all ${theme.transitions.base};
  position: relative;
  overflow: hidden;
  box-shadow: ${theme.shadows.sm};

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: ${theme.colors.border};
    transition: background ${theme.transitions.base};
  }

  &:hover {
    border-color: ${theme.colors.primary}40;
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.md};

    &::before {
      background: ${theme.gradients.primary};
    }
  }
`;

const Top = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.625rem;
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  flex: 1;
  min-width: 0;
`;

const Checkbox = styled.button<{ $done: boolean }>`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid ${({ $done }) => ($done ? theme.colors.success : theme.colors.borderLight)};
  background: ${({ $done }) => ($done ? theme.colors.success : "transparent")};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all ${theme.transitions.base};
  cursor: pointer;

  &:hover {
    border-color: ${theme.colors.success};
    transform: scale(1.1);
  }
`;

const TaskTitle = styled(Link)<{ $done: boolean }>`
  font-size: ${theme.typography.fontSizes.sm};
  font-weight: ${theme.typography.fontWeights.semibold};
  color: ${({ $done }) => ($done ? theme.colors.textMuted : theme.colors.text)};
  text-decoration: ${({ $done }) => ($done ? "line-through" : "none")};
  transition: all ${theme.transitions.fast};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  &:hover { color: ${theme.colors.primary}; }
`;

const Description = styled.p`
  font-size: ${theme.typography.fontSizes.xs};
  color: ${theme.colors.textMuted};
  line-height: ${theme.typography.lineHeights.relaxed};
  margin-bottom: 0.875rem;
`;

const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const DateText = styled.span`
  font-size: ${theme.typography.fontSizes.xs};
  color: ${theme.colors.textMuted};
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.375rem;
`;

export function TaskCard({
  task,
  onToggle,
  onDelete,
  isToggling,
  isDeleting,
}: TaskCardProps) {
  return (
    <Card>
      <Top>
        <TitleRow>
          <Checkbox
            $done={task.done}
            onClick={() => onToggle(task.id, !task.done)}
            disabled={isToggling}
            aria-label={task.done ? "Marcar como pendente" : "Marcar como concluída"}
          >
            {task.done && (
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </Checkbox>
          <TaskTitle href={`/tasks/${task.id}`} $done={task.done} title={task.title}>
            {truncateText(task.title, 45)}
          </TaskTitle>
        </TitleRow>
        <Badge variant={task.done ? "success" : "primary"} dot>
          {task.done ? "Concluída" : "Pendente"}
        </Badge>
      </Top>

      <Description>{truncateText(task.description, 100)}</Description>

      <Footer>
        <DateText>{formatDate(task.createdAt)}</DateText>
        <Actions>
          <Button
            variant="ghost"
            size="sm"
            as={Link as React.ElementType}
            href={`/tasks/${task.id}`}
            icon={
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
            }
          >
            Editar
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => onDelete(task.id)}
            loading={isDeleting}
            icon={
              !isDeleting ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                  <path d="M10 11v6M14 11v6" />
                  <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
                </svg>
              ) : undefined
            }
          >
            Excluir
          </Button>
        </Actions>
      </Footer>
    </Card>
  );
}
