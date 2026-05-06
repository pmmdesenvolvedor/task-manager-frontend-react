"use client";
import styled from "styled-components";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { theme } from "@/styles/theme";
import type { Task } from "@/types/task";

interface TasksBarChartProps {
  tasks: Task[];
}

const ChartCard = styled.div`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.xl};
  padding: 1.5rem;
  box-shadow: ${theme.shadows.card};
`;

const ChartTitle = styled.h3`
  font-size: ${theme.typography.fontSizes.base};
  font-weight: ${theme.typography.fontWeights.semibold};
  color: ${theme.colors.text};
  margin-bottom: 0.25rem;
`;

const ChartSubtitle = styled.p`
  font-size: ${theme.typography.fontSizes.xs};
  color: ${theme.colors.textMuted};
  margin-bottom: 1.5rem;
`;

const TooltipBox = styled.div`
  background: ${theme.colors.surfaceElevated};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  padding: 0.75rem 1rem;
  box-shadow: ${theme.shadows.md};
`;

const TooltipLabel = styled.p`
  font-size: ${theme.typography.fontSizes.xs};
  color: ${theme.colors.textMuted};
  margin-bottom: 0.25rem;
`;

const TooltipValue = styled.p`
  font-size: ${theme.typography.fontSizes.lg};
  font-weight: ${theme.typography.fontWeights.bold};
  color: ${theme.colors.text};
`;

function CustomTooltip({ active, payload, label }: {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <TooltipBox>
      <TooltipLabel>{label}</TooltipLabel>
      <TooltipValue>{payload[0].value} tarefas</TooltipValue>
    </TooltipBox>
  );
}

export function TasksBarChart({ tasks }: TasksBarChartProps) {
  const data = [
    {
      name: "Pendentes",
      value: tasks.filter((t) => !t.done).length,
      color: theme.colors.primary,
    },
    {
      name: "Concluídas",
      value: tasks.filter((t) => t.done).length,
      color: theme.colors.success,
    },
  ];

  return (
    <ChartCard>
      <ChartTitle>Status das Tarefas</ChartTitle>
      <ChartSubtitle>Distribuição por status de conclusão</ChartSubtitle>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} barSize={48}>
          <CartesianGrid strokeDasharray="3 3" stroke={theme.colors.border} vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: theme.colors.textMuted, fontSize: 12 }}
            axisLine={{ stroke: theme.colors.border }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: theme.colors.textMuted, fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: theme.colors.surfaceHover }} />
          <Bar dataKey="value" radius={[6, 6, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
