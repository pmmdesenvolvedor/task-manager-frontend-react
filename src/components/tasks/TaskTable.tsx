"use client";
import styled from "styled-components";
import Link from "next/link";
import { theme } from "@/styles/theme";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Task } from "@/types/task";
import { formatDate, truncateText } from "@/lib/utils";

interface TaskTableProps {
  tasks: Task[];
  onToggle: (id: string, done: boolean) => void;
  onDelete: (id: string) => void;
  isToggling?: boolean;
  isDeleting?: boolean;
}

const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.xl};
  box-shadow: ${theme.shadows.sm};
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  text-align: left;
`;

const Thead = styled.thead`
  background: ${theme.colors.surfaceHover};
  border-bottom: 1px solid ${theme.colors.border};
`;

const Th = styled.th`
  padding: 1rem 1.25rem;
  font-size: ${theme.typography.fontSizes.xs};
  font-weight: ${theme.typography.fontWeights.medium};
  color: ${theme.colors.textSecondary};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  white-space: nowrap;
`;

const Tr = styled.tr`
  border-bottom: 1px solid ${theme.colors.border};
  transition: background ${theme.transitions.fast};

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${theme.colors.surfaceElevated};
  }
`;

const Td = styled.td`
  padding: 1rem 1.25rem;
  vertical-align: middle;
  font-size: ${theme.typography.fontSizes.sm};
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
  font-weight: ${theme.typography.fontWeights.medium};
  color: ${({ $done }) => ($done ? theme.colors.textMuted : theme.colors.text)};
  text-decoration: ${({ $done }) => ($done ? "line-through" : "none")};
  transition: all ${theme.transitions.fast};

  &:hover {
    color: ${theme.colors.primary};
  }
`;

const Description = styled.div`
  color: ${theme.colors.textMuted};
  font-size: ${theme.typography.fontSizes.xs};
  margin-top: 0.25rem;
  max-width: 300px;
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export function TaskTable({
  tasks,
  onToggle,
  onDelete,
  isToggling,
  isDeleting,
}: TaskTableProps) {
  return (
    <TableWrapper>
      <StyledTable>
        <Thead>
          <Tr>
            <Th style={{ width: "40px" }}></Th>
            <Th>Tarefa</Th>
            <Th>Status</Th>
            <Th>Criada em</Th>
            <Th style={{ textAlign: "right" }}>Ações</Th>
          </Tr>
        </Thead>
        <tbody>
          {tasks.map((task) => (
            <Tr key={task.id}>
              <Td>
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
              </Td>
              <Td>
                <TaskTitle href={`/tasks/${task.id}`} $done={task.done} title={task.title}>
                  {truncateText(task.title, 50)}
                </TaskTitle>
                <Description>{truncateText(task.description, 60)}</Description>
              </Td>
              <Td>
                <Badge variant={task.done ? "success" : "primary"} dot>
                  {task.done ? "Concluída" : "Pendente"}
                </Badge>
              </Td>
              <Td style={{ color: theme.colors.textMuted }}>
                {formatDate(task.createdAt)}
              </Td>
              <Td>
                <Actions style={{ justifyContent: "flex-end" }}>
                  <Button
                    variant="ghost"
                    size="sm"
                    as={Link as React.ElementType}
                    href={`/tasks/${task.id}`}
                    aria-label="Editar"
                    style={{ padding: "0.375rem" }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(task.id)}
                    loading={isDeleting}
                    aria-label="Excluir"
                    style={{ padding: "0.375rem", color: theme.colors.danger }}
                  >
                    {!isDeleting && (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                        <path d="M10 11v6M14 11v6" />
                      </svg>
                    )}
                  </Button>
                </Actions>
              </Td>
            </Tr>
          ))}
        </tbody>
      </StyledTable>
    </TableWrapper>
  );
}
