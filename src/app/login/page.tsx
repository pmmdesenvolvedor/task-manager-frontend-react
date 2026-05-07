"use client";
import styled from "styled-components";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { theme } from "@/styles/theme";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Toast } from "@/components/ui/Toast";
import { useAuth } from "@/hooks/useAuth";
import { getErrorMessage } from "@/lib/utils";

const loginSchema = z.object({
  email: z.string().email("E-mail inválido"),
  password: z.string().min(1, "Senha é obrigatória"),
});

type LoginForm = z.infer<typeof loginSchema>;

const Page = styled.div`
  min-height: 100vh;
  background: ${theme.colors.bg};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: -30%;
    left: -20%;
    width: 600px;
    height: 600px;
    border-radius: 50%;
    background: ${theme.colors.primaryGlow};
    filter: blur(120px);
    opacity: 0.4;
    pointer-events: none;
  }

  &::after {
    content: "";
    position: absolute;
    bottom: -20%;
    right: -10%;
    width: 500px;
    height: 500px;
    border-radius: 50%;
    background: ${theme.colors.accentGlow};
    filter: blur(100px);
    opacity: 0.3;
    pointer-events: none;
  }
`;

const Card = styled.div`
  width: 100%;
  max-width: 420px;
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii["2xl"]};
  padding: 2.5rem 2rem;
  box-shadow: ${theme.shadows.lg};
  position: relative;
  z-index: 1;
`;

const LogoArea = styled.div`
  text-align: center;
  margin-bottom: 2rem;
`;

const LogoIcon = styled.div`
  width: 56px;
  height: 56px;
  border-radius: ${theme.radii.xl};
  background: ${theme.gradients.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  box-shadow: ${theme.shadows.glow};
`;

const Title = styled.h1`
  font-size: ${theme.typography.fontSizes["2xl"]};
  font-weight: ${theme.typography.fontWeights.bold};
  color: ${theme.colors.text};
  margin-bottom: 0.375rem;
`;

const Subtitle = styled.p`
  font-size: ${theme.typography.fontSizes.sm};
  color: ${theme.colors.textMuted};
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Divider = styled.p`
  text-align: center;
  font-size: ${theme.typography.fontSizes.sm};
  color: ${theme.colors.textMuted};
  margin-top: 1rem;

  a {
    color: ${theme.colors.primary};
    font-weight: ${theme.typography.fontWeights.medium};
    &:hover {
      text-decoration: underline;
    }
  }
`;

export default function LoginPage() {
  const { login } = useAuth();
  const [toastMsg, setToastMsg] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data: LoginForm) => {
    try {
      await login(data);
    } catch (err) {
      setToastMsg(getErrorMessage(err));
    }
  };

  return (
    <Page>
      {toastMsg && (
        <Toast
          message={toastMsg}
          type="error"
          onClose={() => setToastMsg("")}
        />
      )}
      <Card>
        <LogoArea>
          <LogoIcon>
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 11l3 3L22 4" />
              <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
            </svg>
          </LogoIcon>
          <Title>Bem-vindo de volta</Title>
          <Subtitle>Faça login para acessar suas tarefas</Subtitle>
        </LogoArea>

        <Form onSubmit={handleSubmit(onSubmit)}>
          <Input
            id="login-email"
            label="E-mail"
            type="email"
            placeholder="seu@email.com"
            error={errors.email?.message}
            icon={
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            }
            {...register("email")}
          />
          <Input
            id="login-password"
            label="Senha"
            type="password"
            placeholder="••••••••"
            error={errors.password?.message}
            icon={
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0110 0v4" />
              </svg>
            }
            {...register("password")}
          />
          <Button
            type="submit"
            fullWidth
            loading={isSubmitting}
            style={{ marginTop: "0.5rem" }}
          >
            Entrar
          </Button>
        </Form>

        <Divider>
          Não tem uma conta? <Link href="/register">Cadastre-se</Link>
        </Divider>
      </Card>
    </Page>
  );
}
