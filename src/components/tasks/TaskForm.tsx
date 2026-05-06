"use client";
import styled from "styled-components";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { theme } from "@/styles/theme";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import type { Task } from "@/types/task";

const createSchema = z.object({
  title: z.string().min(1, "Título é obrigatório").max(100, "Máximo 100 caracteres"),
  description: z.string().min(1, "Descrição é obrigatória").max(280, "Máximo 280 caracteres"),
});

const updateSchema = z.object({
  title: z.string().min(1, "Título não pode ser vazio").max(100, "Máximo 100 caracteres").optional(),
  description: z.string().min(1, "Descrição não pode ser vazia").max(280, "Máximo 280 caracteres").optional(),
  done: z.boolean().optional(),
});

type CreateFormData = z.infer<typeof createSchema>;
type UpdateFormData = z.infer<typeof updateSchema>;

interface TaskFormProps {
  task?: Task;
  onSubmit: (data: CreateFormData | UpdateFormData) => Promise<void>;
  isLoading?: boolean;
}

const FormWrapper = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

const TextArea = styled.textarea<{ $hasError: boolean }>`
  width: 100%;
  background: ${theme.colors.surface};
  border: 1px solid ${({ $hasError }) => ($hasError ? theme.colors.danger : theme.colors.border)};
  border-radius: ${theme.radii.md};
  color: ${theme.colors.text};
  font-size: ${theme.typography.fontSizes.sm};
  font-family: ${theme.typography.fontFamily};
  padding: 0.625rem 0.875rem;
  transition: all ${theme.transitions.base};
  outline: none;
  resize: vertical;
  min-height: 100px;
  line-height: ${theme.typography.lineHeights.relaxed};

  &::placeholder { color: ${theme.colors.textMuted}; }

  &:focus {
    border-color: ${({ $hasError }) => ($hasError ? theme.colors.danger : theme.colors.primary)};
    box-shadow: 0 0 0 3px ${({ $hasError }) => ($hasError ? theme.colors.dangerBg : theme.colors.primaryGlow)};
    background: ${theme.colors.surfaceHover};
  }
`;

const FieldLabel = styled.label`
  display: block;
  font-size: ${theme.typography.fontSizes.sm};
  font-weight: ${theme.typography.fontWeights.medium};
  color: ${theme.colors.textSecondary};
  margin-bottom: 0.375rem;
`;

const FieldError = styled.span`
  font-size: ${theme.typography.fontSizes.xs};
  color: ${theme.colors.danger};
  margin-top: 0.25rem;
  display: block;
`;

const CharCount = styled.span`
  font-size: ${theme.typography.fontSizes.xs};
  color: ${theme.colors.textMuted};
  text-align: right;
`;

const ToggleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.875rem;
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
`;

const Toggle = styled.input`
  width: 18px;
  height: 18px;
  accent-color: ${theme.colors.success};
  cursor: pointer;
`;

const ToggleLabel = styled.label`
  font-size: ${theme.typography.fontSizes.sm};
  color: ${theme.colors.text};
  cursor: pointer;
`;

const Actions = styled.div`
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
`;

export function TaskForm({ task, onSubmit, isLoading }: TaskFormProps) {
  const isEditing = !!task;

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CreateFormData | UpdateFormData>({
    resolver: zodResolver(isEditing ? updateSchema : createSchema),
    defaultValues: task
      ? { title: task.title, description: task.description, done: task.done }
      : { title: "", description: "" },
  });

  const description = watch("description") as string ?? "";

  return (
    <FormWrapper onSubmit={handleSubmit(onSubmit)}>
      <Input
        id="task-title"
        label="Título"
        placeholder="Ex: Implementar autenticação"
        error={errors.title?.message}
        {...register("title")}
      />

      <div>
        <FieldLabel htmlFor="task-description">Descrição</FieldLabel>
        <TextArea
          id="task-description"
          placeholder="Descreva os detalhes da tarefa..."
          $hasError={!!errors.description}
          {...register("description")}
        />
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          {errors.description ? (
            <FieldError role="alert">{errors.description.message}</FieldError>
          ) : <span />}
          <CharCount>{description.length}/280</CharCount>
        </div>
      </div>

      {isEditing && (
        <ToggleRow>
          <Toggle id="task-done" type="checkbox" {...register("done")} />
          <ToggleLabel htmlFor="task-done">Marcar como concluída</ToggleLabel>
        </ToggleRow>
      )}

      <Actions>
        <Button
          type="submit"
          loading={isLoading}
          fullWidth
          icon={
            !isLoading ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {isEditing ? (
                  <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2zM17 21v-8H7v8M7 3v5h8" />
                ) : (
                  <>
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </>
                )}
              </svg>
            ) : undefined
          }
        >
          {isEditing ? "Salvar Alterações" : "Criar Tarefa"}
        </Button>
      </Actions>
    </FormWrapper>
  );
}
