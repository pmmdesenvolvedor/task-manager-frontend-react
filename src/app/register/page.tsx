"use client";
import styled from "styled-components";
import Link from "next/link";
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

const registerSchema = z
  .object({
    email: z.string().email("E-mail inválido"),
    password: z.string().min(6, "Mínimo 6 caracteres"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Senhas não conferem",
    path: ["confirmPassword"],
  });

type RegisterForm = z.infer<typeof registerSchema>;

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
    top: -20%;
    right: -15%;
    width: 500px;
    height: 500px;
    border-radius: 50%;
    background: ${theme.colors.accentGlow};
    filter: blur(100px);
    opacity: 0.35;
    pointer-events: none;
  }

  &::after {
    content: "";
    position: absolute;
    bottom: -20%;
    left: -10%;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    background: ${theme.colors.primaryGlow};
    filter: blur(80px);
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
  box-shadow: ${theme.shadows.glowSuccess};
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

export default function RegisterPage() {
  const { register: authRegister } = useAuth();
  const [toast, setToast] = useState<{
    msg: string;
    type: "success" | "error";
  } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (data: RegisterForm) => {
    try {
      await authRegister({ email: data.email, password: data.password });
      setToast({ msg: "Conta criada! Faça login.", type: "success" });
    } catch (err) {
      setToast({ msg: getErrorMessage(err), type: "error" });
    }
  };

  return (
    <Page>
      {toast && (
        <Toast
          message={toast.msg}
          type={toast.type}
          onClose={() => setToast(null)}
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
              <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <line x1="19" y1="8" x2="19" y2="14" />
              <line x1="22" y1="11" x2="16" y2="11" />
            </svg>
          </LogoIcon>
          <Title>Criar conta</Title>
          <Subtitle>Comece a gerenciar suas tarefas agora</Subtitle>
        </LogoArea>

        <Form onSubmit={handleSubmit(onSubmit)}>
          <Input
            id="register-email"
            label="E-mail"
            type="email"
            placeholder="seu@email.com"
            error={errors.email?.message}
            {...register("email")}
          />
          <Input
            id="register-password"
            label="Senha"
            type="password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...register("password")}
          />
          <Input
            id="register-confirm"
            label="Confirmar Senha"
            type="password"
            placeholder="••••••••"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />
          <Button
            type="submit"
            fullWidth
            loading={isSubmitting}
            style={{ marginTop: "0.5rem" }}
          >
            Criar Conta
          </Button>
        </Form>

        <Divider>
          Já tem uma conta? <Link href="/login">Entrar</Link>
        </Divider>
      </Card>
    </Page>
  );
}
