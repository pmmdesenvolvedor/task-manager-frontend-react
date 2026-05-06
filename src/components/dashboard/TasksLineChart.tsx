"use client";
import styled from "styled-components";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import { theme } from "@/styles/theme";
import type { Task } from "@/types/task";

interface TasksLineChartProps {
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
  color: ${theme.colors.accent};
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
      <TooltipValue>{payload[0].value} criadas</TooltipValue>
    </TooltipBox>
  );
}

function getLast7Days(): { date: string; label: string; count: number }[] {
  const days: { date: string; label: string; count: number }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push({
      date: d.toISOString().slice(0, 10),
      label: d.toLocaleDateString("pt-BR", { weekday: "short" }),
      count: 0,
    });
  }
  return days;
}

export function TasksLineChart({ tasks }: TasksLineChartProps) {
  const days = getLast7Days();
  tasks.forEach((task) => {
    const day = task.createdAt.slice(0, 10);
    const found = days.find((d) => d.date === day);
    if (found) found.count += 1;
  });

  const data = days.map((d) => ({ name: d.label, value: d.count }));

  return (
    <ChartCard>
      <ChartTitle>Criação nos Últimos 7 Dias</ChartTitle>
      <ChartSubtitle>Histórico de tarefas criadas por dia</ChartSubtitle>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorAccent" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={theme.colors.accent} stopOpacity={0.3} />
              <stop offset="95%" stopColor={theme.colors.accent} stopOpacity={0} />
            </linearGradient>
          </defs>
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
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="value"
            stroke={theme.colors.accent}
            strokeWidth={2}
            fill="url(#colorAccent)"
            dot={{ fill: theme.colors.accent, r: 4, strokeWidth: 0 }}
            activeDot={{ r: 6, fill: theme.colors.accent, stroke: theme.colors.accentGlow, strokeWidth: 3 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
