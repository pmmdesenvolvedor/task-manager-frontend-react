"use client";
import styled, { keyframes } from "styled-components";
import { theme } from "@/styles/theme";

const shimmer = keyframes`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

interface SkeletonProps {
  width?: string;
  height?: string;
  borderRadius?: string;
  className?: string;
}

export const Skeleton = styled.div<SkeletonProps>`
  width: ${({ width }) => width || "100%"};
  height: ${({ height }) => height || "1rem"};
  border-radius: ${({ borderRadius }) => borderRadius || theme.radii.md};
  background: linear-gradient(
    90deg,
    ${theme.colors.surface} 25%,
    ${theme.colors.surfaceHover} 50%,
    ${theme.colors.surface} 75%
  );
  background-size: 200% 100%;
  animation: ${shimmer} 1.5s infinite;
`;

export function SkeletonCard() {
  return (
    <div style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Skeleton width="60%" height="1rem" />
        <Skeleton width="4rem" height="1.5rem" borderRadius={theme.radii.full} />
      </div>
      <Skeleton width="85%" height="0.875rem" />
      <Skeleton width="40%" height="0.75rem" />
    </div>
  );
}
