"use client";
import styled from "styled-components";
import type { Metadata } from "next";
import { theme } from "@/styles/theme";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { TasksBarChart } from "@/components/dashboard/TasksBarChart";
import { TasksLineChart } from "@/components/dashboard/TasksLineChart";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { Spinner } from "@/components/ui/Spinner";
import { Skeleton } from "@/components/ui/Skeleton";
import { useTasks } from "@/hooks/useTasks";
import { getTasksStats } from "@/lib/utils";

const Grid = styled.div`
  display: grid;
  gap: 1.25rem;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.25rem;

  @media (max-width: ${theme.breakpoints.xl}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`;

const BottomGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
`;

const SkeletonCard = styled.div`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.xl};
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export default function DashboardPage() {
  // Load all tasks (high limit) for dashboard stats
  const { data: tasksData, isLoading } = useTasks({ limit: 100 });
  const tasks = tasksData?.data ?? [];
  const stats = getTasksStats(tasks);

  if (isLoading) {
    return (
      <Grid>
        <StatsGrid>
          {[...Array(4)].map((_, i) => (
            <SkeletonCard key={i}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  <Skeleton width="80px" height="0.75rem" />
                  <Skeleton width="60px" height="2rem" />
                </div>
                <Skeleton width="44px" height="44px" borderRadius={theme.radii.lg} />
              </div>
            </SkeletonCard>
          ))}
        </StatsGrid>
        <ChartsGrid>
          <SkeletonCard style={{ height: "280px" }} />
          <SkeletonCard style={{ height: "280px" }} />
        </ChartsGrid>
      </Grid>
    );
  }

  return (
    <Grid>
      <StatsGrid>
        <StatsCard
          title="Total de Tarefas"
          value={stats.total}
          color="primary"
          subtitle="No seu workspace"
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
            </svg>
          }
        />
        <StatsCard
          title="Concluídas"
          value={stats.done}
          color="success"
          subtitle="Tarefas finalizadas"
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          }
        />
        <StatsCard
          title="Pendentes"
          value={stats.pending}
          color="warning"
          subtitle="Aguardando conclusão"
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          }
        />
        <StatsCard
          title="Taxa de Conclusão"
          value={`${stats.completionRate}%`}
          color="accent"
          subtitle="Das tarefas totais"
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="20" x2="18" y2="10" />
              <line x1="12" y1="20" x2="12" y2="4" />
              <line x1="6" y1="20" x2="6" y2="14" />
            </svg>
          }
        />
      </StatsGrid>

      <ChartsGrid>
        <TasksBarChart tasks={tasks} />
        <TasksLineChart tasks={tasks} />
      </ChartsGrid>

      <BottomGrid>
        <RecentActivity tasks={tasks} />
      </BottomGrid>
    </Grid>
  );
}
