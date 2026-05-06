"use client";
import styled from "styled-components";
import { usePathname } from "next/navigation";
import { theme } from "@/styles/theme";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/providers/CustomThemeProvider";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

const TITLES: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/tasks": "Minhas Tarefas",
  "/tasks/new": "Nova Tarefa",
};

const HeaderWrapper = styled.header`
  height: 64px;
  background: ${theme.colors.surface};
  border-bottom: 1px solid ${theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
  position: sticky;
  top: 0;
  z-index: ${theme.zIndex.header};
  backdrop-filter: blur(8px);
  background: ${theme.colors.surface}E8;
`;

const Left = styled.div`
  display: flex;
  flex-direction: column;
`;

const PageTitle = styled.h1`
  font-size: ${theme.typography.fontSizes.lg};
  font-weight: ${theme.typography.fontWeights.semibold};
  color: ${theme.colors.text};
  line-height: 1;
`;

const Breadcrumb = styled.p`
  font-size: ${theme.typography.fontSizes.xs};
  color: ${theme.colors.textMuted};
  margin-top: 0.125rem;
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const GlowDot = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  font-size: ${theme.typography.fontSizes.xs};
  color: ${theme.colors.success};
  background: ${theme.colors.successBg};
  padding: 0.25rem 0.625rem;
  border-radius: ${theme.radii.full};
  border: 1px solid ${theme.colors.success}30;

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${theme.colors.success};
    box-shadow: 0 0 8px ${theme.colors.success};
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
  }
`;

const IconButton = styled.button`
  width: 36px;
  height: 36px;
  border-radius: ${theme.radii.full};
  background: ${theme.colors.surfaceHover};
  color: ${theme.colors.textSecondary};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all ${theme.transitions.fast};
  border: 1px solid ${theme.colors.borderLight};

  &:hover {
    color: ${theme.colors.primary};
    background: ${theme.colors.primaryGlow};
    border-color: ${theme.colors.primary}40;
    transform: scale(1.05);
  }
`;

export function Header() {
  const pathname = usePathname();
  const { user } = useAuth();
  const { themeMode, toggleTheme } = useTheme();

  const title =
    TITLES[pathname] ||
    (pathname.startsWith("/tasks/") && pathname !== "/tasks/new"
      ? "Editar Tarefa"
      : "Painel");

  return (
    <HeaderWrapper>
      <Left>
        <PageTitle>{title}</PageTitle>
        <Breadcrumb>TaskManager / {title}</Breadcrumb>
      </Left>
      <Right>
        <IconButton onClick={toggleTheme} aria-label="Alternar tema">
          {themeMode === "dark" ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5"/>
              <line x1="12" y1="1" x2="12" y2="3"/>
              <line x1="12" y1="21" x2="12" y2="23"/>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
              <line x1="1" y1="12" x2="3" y2="12"/>
              <line x1="21" y1="12" x2="23" y2="12"/>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
          )}
        </IconButton>
        <GlowDot>API Online</GlowDot>
        {pathname !== "/tasks/new" && (
          <Button size="sm" as={Link as React.ElementType} href="/tasks/new" icon={
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          }>
            Nova Tarefa
          </Button>
        )}
      </Right>
    </HeaderWrapper>
  );
}
