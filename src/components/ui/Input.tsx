"use client";
import styled from "styled-components";
import { theme } from "@/styles/theme";
import { forwardRef } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  width: 100%;
`;

const Label = styled.label`
  font-size: ${theme.typography.fontSizes.sm};
  font-weight: ${theme.typography.fontWeights.medium};
  color: ${theme.colors.textSecondary};
`;

const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const IconWrapper = styled.span`
  position: absolute;
  left: 0.875rem;
  color: ${theme.colors.textMuted};
  display: flex;
  align-items: center;
  pointer-events: none;
`;

const StyledInput = styled.input<{ $hasIcon: boolean; $hasError: boolean }>`
  width: 100%;
  background: ${theme.colors.surface};
  border: 1px solid ${({ $hasError }) => ($hasError ? theme.colors.danger : theme.colors.border)};
  border-radius: ${theme.radii.md};
  color: ${theme.colors.text};
  font-size: ${theme.typography.fontSizes.sm};
  font-family: ${theme.typography.fontFamily};
  padding: 0.625rem ${({ $hasIcon }) => ($hasIcon ? "2.75rem" : "0.875rem")};
  transition: all ${theme.transitions.base};
  outline: none;

  &::placeholder {
    color: ${theme.colors.textMuted};
  }

  &:focus {
    border-color: ${({ $hasError }) => ($hasError ? theme.colors.danger : theme.colors.primary)};
    box-shadow: 0 0 0 3px ${({ $hasError }) =>
      $hasError ? theme.colors.dangerBg : theme.colors.primaryGlow};
    background: ${theme.colors.surfaceHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const ErrorText = styled.span`
  font-size: ${theme.typography.fontSizes.xs};
  color: ${theme.colors.danger};
`;

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, id, ...props }, ref) => {
    return (
      <Wrapper>
        {label && <Label htmlFor={id}>{label}</Label>}
        <InputWrapper>
          {icon && <IconWrapper>{icon}</IconWrapper>}
          <StyledInput
            ref={ref}
            id={id}
            $hasIcon={!!icon}
            $hasError={!!error}
            {...props}
          />
        </InputWrapper>
        {error && <ErrorText role="alert">{error}</ErrorText>}
      </Wrapper>
    );
  }
);

Input.displayName = "Input";
