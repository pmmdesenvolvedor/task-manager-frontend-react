"use client";
import styled, { keyframes } from "styled-components";
import { theme } from "@/styles/theme";
import { useEffect } from "react";

type ToastType = "success" | "error" | "warning" | "info";

interface ToastProps {
  message: string;
  type?: ToastType;
  onClose: () => void;
  duration?: number;
}

const slideIn = keyframes`
  from {
    transform: translateX(110%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`;

const icons: Record<ToastType, string> = {
  success: "✓",
  error: "✕",
  warning: "⚠",
  info: "ℹ",
};

const colors: Record<ToastType, { bg: string; border: string; icon: string }> = {
  success: { bg: theme.colors.successBg, border: theme.colors.success + "40", icon: theme.colors.success },
  error: { bg: theme.colors.dangerBg, border: theme.colors.danger + "40", icon: theme.colors.danger },
  warning: { bg: theme.colors.warningBg, border: theme.colors.warning + "40", icon: theme.colors.warning },
  info: { bg: theme.colors.accentGlow, border: theme.colors.accent + "40", icon: theme.colors.accent },
};

const ToastWrapper = styled.div<{ $type: ToastType }>`
  position: fixed;
  top: 1.5rem;
  right: 1.5rem;
  z-index: ${theme.zIndex.toast};
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 1rem 1.25rem;
  border-radius: ${theme.radii.lg};
  background: ${({ $type }) => colors[$type].bg};
  border: 1px solid ${({ $type }) => colors[$type].border};
  box-shadow: ${theme.shadows.lg};
  animation: ${slideIn} 0.3s ease forwards;
  max-width: 380px;
  backdrop-filter: blur(12px);
`;

const IconBubble = styled.span<{ $type: ToastType }>`
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
  background: ${({ $type }) => colors[$type].icon}20;
  color: ${({ $type }) => colors[$type].icon};
`;

const Message = styled.p`
  font-size: ${theme.typography.fontSizes.sm};
  color: ${theme.colors.text};
  line-height: ${theme.typography.lineHeights.snug};
  flex: 1;
`;

const CloseBtn = styled.button`
  color: ${theme.colors.textMuted};
  font-size: 1rem;
  line-height: 1;
  padding: 0.125rem;
  transition: color ${theme.transitions.fast};
  &:hover { color: ${theme.colors.text}; }
`;

export function Toast({ message, type = "info", onClose, duration = 4000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <ToastWrapper $type={type} role="alert">
      <IconBubble $type={type}>{icons[type]}</IconBubble>
      <Message>{message}</Message>
      <CloseBtn onClick={onClose} aria-label="Fechar notificação">✕</CloseBtn>
    </ToastWrapper>
  );
}
