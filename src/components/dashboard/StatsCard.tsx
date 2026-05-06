"use client";
import styled, { keyframes } from "styled-components";
import { theme } from "@/styles/theme";

interface StatsCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color?: "primary" | "success" | "warning" | "danger" | "accent";
  subtitle?: string;
  trend?: number;
}

const colorMap = {
  primary: { glow: theme.colors.primaryGlow, accent: theme.colors.primary, bg: theme.colors.primaryGlow },
  success: { glow: "rgba(0, 229, 160, 0.3)", accent: theme.colors.success, bg: theme.colors.successBg },
  warning: { glow: "rgba(255,184,0,0.2)", accent: theme.colors.warning, bg: theme.colors.warningBg },
  danger: { glow: "rgba(255,75,107,0.2)", accent: theme.colors.danger, bg: theme.colors.dangerBg },
  accent: { glow: theme.colors.accentGlow, accent: theme.colors.accent, bg: theme.colors.accentGlow },
};

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Card = styled.div<{ $color: keyof typeof colorMap }>`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.xl};
  padding: 1.5rem;
  position: relative;
  overflow: hidden;
  animation: ${fadeUp} 0.4s ease forwards;
  transition: transform ${theme.transitions.base}, box-shadow ${theme.transitions.base};
  box-shadow: ${theme.shadows.card};

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, ${({ $color }) => colorMap[$color].accent}, transparent);
  }

  &::after {
    content: '';
    position: absolute;
    top: -40%;
    right: -10%;
    width: 160px;
    height: 160px;
    border-radius: 50%;
    background: ${({ $color }) => colorMap[$color].bg};
    filter: blur(40px);
    opacity: 0.6;
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-3px);
    box-shadow: ${theme.shadows.lg}, 0 0 30px ${({ $color }) => colorMap[$color].glow};
    border-color: ${({ $color }) => colorMap[$color].accent}40;
  }
`;

const Top = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 1rem;
`;

const IconBubble = styled.div<{ $color: keyof typeof colorMap }>`
  width: 44px;
  height: 44px;
  border-radius: ${theme.radii.lg};
  background: ${({ $color }) => colorMap[$color].bg};
  border: 1px solid ${({ $color }) => colorMap[$color].accent}30;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ $color }) => colorMap[$color].accent};
  flex-shrink: 0;
`;

const Title = styled.p`
  font-size: ${theme.typography.fontSizes.sm};
  color: ${theme.colors.textSecondary};
  font-weight: ${theme.typography.fontWeights.medium};
  margin-bottom: 0.375rem;
`;

const Value = styled.p<{ $color: keyof typeof colorMap }>`
  font-size: ${theme.typography.fontSizes["3xl"]};
  font-weight: ${theme.typography.fontWeights.extrabold};
  color: ${theme.colors.text};
  line-height: 1;
  letter-spacing: -0.02em;
`;

const Subtitle = styled.p`
  font-size: ${theme.typography.fontSizes.xs};
  color: ${theme.colors.textMuted};
  margin-top: 0.375rem;
`;

const Trend = styled.span<{ $positive: boolean }>`
  font-size: ${theme.typography.fontSizes.xs};
  font-weight: ${theme.typography.fontWeights.semibold};
  color: ${({ $positive }) => ($positive ? theme.colors.success : theme.colors.danger)};
  background: ${({ $positive }) => ($positive ? theme.colors.successBg : theme.colors.dangerBg)};
  padding: 0.125rem 0.5rem;
  border-radius: ${theme.radii.full};
`;

export function StatsCard({
  title,
  value,
  icon,
  color = "primary",
  subtitle,
  trend,
}: StatsCardProps) {
  return (
    <Card $color={color}>
      <Top>
        <div>
          <Title>{title}</Title>
          <Value $color={color}>{value}</Value>
          {subtitle && <Subtitle>{subtitle}</Subtitle>}
        </div>
        <IconBubble $color={color}>{icon}</IconBubble>
      </Top>
      {trend !== undefined && (
        <Trend $positive={trend >= 0}>
          {trend >= 0 ? "▲" : "▼"} {Math.abs(trend)}%
        </Trend>
      )}
    </Card>
  );
}
