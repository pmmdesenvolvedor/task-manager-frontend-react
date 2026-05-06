"use client";
import styled, { css } from "styled-components";
import { theme } from "@/styles/theme";

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost" | "success";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  // Polymorphic prop for rendering as Link or other elements
  as?: React.ElementType;
  href?: string;
}

const sizeStyles = {
  sm: css`
    padding: 0.375rem 0.75rem;
    font-size: ${theme.typography.fontSizes.sm};
    border-radius: ${theme.radii.md};
    gap: 0.375rem;
  `,
  md: css`
    padding: 0.625rem 1.25rem;
    font-size: ${theme.typography.fontSizes.sm};
    border-radius: ${theme.radii.md};
    gap: 0.5rem;
  `,
  lg: css`
    padding: 0.875rem 1.75rem;
    font-size: ${theme.typography.fontSizes.base};
    border-radius: ${theme.radii.lg};
    gap: 0.625rem;
  `,
};

const variantStyles = {
  primary: css`
    background: linear-gradient(135deg, ${theme.colors.primary} 0%, #8B7FFF 100%);
    color: white;
    border: 1px solid transparent;
    box-shadow: 0 0 20px ${theme.colors.primaryGlow};

    &:hover:not(:disabled) {
      background: linear-gradient(135deg, ${theme.colors.primaryHover} 0%, #9B8FFF 100%);
      box-shadow: 0 0 30px ${theme.colors.primaryGlow};
      transform: translateY(-1px);
    }
    &:active:not(:disabled) { transform: translateY(0); }
  `,
  secondary: css`
    background: ${theme.colors.surface};
    color: ${theme.colors.text};
    border: 1px solid ${theme.colors.border};

    &:hover:not(:disabled) {
      background: ${theme.colors.surfaceHover};
      border-color: ${theme.colors.borderLight};
      transform: translateY(-1px);
    }
    &:active:not(:disabled) { transform: translateY(0); }
  `,
  danger: css`
    background: ${theme.colors.dangerBg};
    color: ${theme.colors.danger};
    border: 1px solid ${theme.colors.danger}40;

    &:hover:not(:disabled) {
      background: ${theme.colors.danger};
      color: white;
      box-shadow: 0 0 20px ${theme.colors.dangerBg};
      transform: translateY(-1px);
    }
    &:active:not(:disabled) { transform: translateY(0); }
  `,
  success: css`
    background: ${theme.colors.successBg};
    color: ${theme.colors.success};
    border: 1px solid ${theme.colors.success}40;

    &:hover:not(:disabled) {
      background: ${theme.colors.success};
      color: ${theme.colors.bg};
      transform: translateY(-1px);
    }
    &:active:not(:disabled) { transform: translateY(0); }
  `,
  ghost: css`
    background: transparent;
    color: ${theme.colors.textSecondary};
    border: 1px solid transparent;

    &:hover:not(:disabled) {
      background: ${theme.colors.surface};
      color: ${theme.colors.text};
    }
  `,
};

const StyledButton = styled.button<{
  $variant: ButtonVariant;
  $size: ButtonSize;
  $fullWidth: boolean;
  $loading: boolean;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: ${theme.typography.fontWeights.medium};
  font-family: ${theme.typography.fontFamily};
  transition: all ${theme.transitions.base};
  cursor: pointer;
  white-space: nowrap;
  position: relative;
  width: ${({ $fullWidth }) => ($fullWidth ? "100%" : "auto")};
  opacity: ${({ $loading }) => ($loading ? 0.7 : 1)};
  pointer-events: ${({ $loading }) => ($loading ? "none" : "auto")};

  ${({ $size }) => sizeStyles[$size]}
  ${({ $variant }) => variantStyles[$variant]}

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
    transform: none;
  }

  .spinner {
    width: 14px;
    height: 14px;
    border: 2px solid currentColor;
    border-top-color: transparent;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  icon,
  children,
  as: Component,
  ...props
}: ButtonProps) {
  if (Component) {
    return (
      <StyledButton
        as={Component}
        $variant={variant}
        $size={size}
        $loading={loading}
        $fullWidth={fullWidth}
        {...(props as React.ComponentPropsWithoutRef<typeof Component>)}
      >
        {loading ? <span className="spinner" /> : icon}
        {children}
      </StyledButton>
    );
  }

  return (
    <StyledButton
      $variant={variant}
      $size={size}
      $loading={loading}
      $fullWidth={fullWidth}
      {...props}
    >
      {loading ? <span className="spinner" /> : icon}
      {children}
    </StyledButton>
  );
}
