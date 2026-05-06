"use client";
import styled, { keyframes } from "styled-components";
import { theme } from "@/styles/theme";

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const Wrapper = styled.div<{ $size: number; $fullPage: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  ${({ $fullPage }) => $fullPage && `
    min-height: 60vh;
    width: 100%;
  `}
`;

const Ring = styled.div<{ $size: number; $color: string }>`
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  border: ${({ $size }) => Math.max(2, $size / 12)}px solid ${theme.colors.border};
  border-top-color: ${({ $color }) => $color};
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;

interface SpinnerProps {
  size?: number;
  color?: string;
  fullPage?: boolean;
}

export function Spinner({
  size = 32,
  color = theme.colors.primary,
  fullPage = false,
}: SpinnerProps) {
  return (
    <Wrapper $size={size} $fullPage={fullPage}>
      <Ring $size={size} $color={color} role="status" aria-label="Carregando..." />
    </Wrapper>
  );
}
