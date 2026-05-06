"use client";
import styled, { css } from "styled-components";
import { theme } from "@/styles/theme";

type BadgeVariant = "default" | "success" | "warning" | "danger" | "accent" | "primary";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  dot?: boolean;
}

const variantStyles: Record<BadgeVariant, ReturnType<typeof css>> = {
  default: css`
    background: ${theme.colors.surface};
    color: ${theme.colors.textSecondary};
    border-color: ${theme.colors.border};
    .dot { background: ${theme.colors.textMuted}; }
  `,
  success: css`
    background: ${theme.colors.successBg};
    color: ${theme.colors.success};
    border-color: ${theme.colors.success}30;
    .dot { background: ${theme.colors.success}; }
  `,
  warning: css`
    background: ${theme.colors.warningBg};
    color: ${theme.colors.warning};
    border-color: ${theme.colors.warning}30;
    .dot { background: ${theme.colors.warning}; }
  `,
  danger: css`
    background: ${theme.colors.dangerBg};
    color: ${theme.colors.danger};
    border-color: ${theme.colors.danger}30;
    .dot { background: ${theme.colors.danger}; }
  `,
  accent: css`
    background: ${theme.colors.accentGlow};
    color: ${theme.colors.accent};
    border-color: ${theme.colors.accent}30;
    .dot { background: ${theme.colors.accent}; }
  `,
  primary: css`
    background: ${theme.colors.primaryGlow};
    color: ${theme.colors.primary};
    border-color: ${theme.colors.primary}30;
    .dot { background: ${theme.colors.primary}; }
  `,
};

const StyledBadge = styled.span<{ $variant: BadgeVariant }>`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.25rem 0.625rem;
  border-radius: ${theme.radii.full};
  border: 1px solid;
  font-size: ${theme.typography.fontSizes.xs};
  font-weight: ${theme.typography.fontWeights.semibold};
  white-space: nowrap;
  ${({ $variant }) => variantStyles[$variant]}

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    flex-shrink: 0;
  }
`;

export function Badge({ variant = "default", children, dot }: BadgeProps) {
  return (
    <StyledBadge $variant={variant}>
      {dot && <span className="dot" />}
      {children}
    </StyledBadge>
  );
}
