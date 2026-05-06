"use client";
import styled from "styled-components";
import { theme } from "@/styles/theme";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import type { TaskFilters } from "@/types/task";

interface TaskFiltersProps {
  filters: TaskFilters;
  onChange: (filters: Partial<TaskFilters>) => void;
  viewMode: "grid" | "table";
  onViewChange: (mode: "grid" | "table") => void;
}

const FiltersWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

const SearchWrapper = styled.div`
  flex: 1;
  min-width: 200px;
  max-width: 360px;
`;

const FilterGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.375rem;
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  padding: 0.25rem;
`;

const FilterBtn = styled.button<{ $active: boolean }>`
  padding: 0.375rem 0.75rem;
  border-radius: ${theme.radii.sm};
  font-size: ${theme.typography.fontSizes.sm};
  font-weight: ${theme.typography.fontWeights.medium};
  color: ${({ $active }) => ($active ? theme.colors.text : theme.colors.textMuted)};
  background: ${({ $active }) => ($active ? theme.colors.primaryGlow : "transparent")};
  border: 1px solid ${({ $active }) => ($active ? theme.colors.primary + "40" : "transparent")};
  transition: all ${theme.transitions.fast};
  white-space: nowrap;

  &:hover {
    color: ${theme.colors.text};
    background: ${theme.colors.surfaceHover};
  }
`;

const SortSelect = styled.select`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  color: ${theme.colors.textSecondary};
  font-size: ${theme.typography.fontSizes.sm};
  font-family: ${theme.typography.fontFamily};
  padding: 0.5rem 0.75rem;
  outline: none;
  cursor: pointer;
  transition: border-color ${theme.transitions.fast};

  &:focus {
    border-color: ${theme.colors.primary};
  }

  option {
    background: ${theme.colors.surfaceElevated};
    color: ${theme.colors.text};
  }
`;

const ViewToggleGroup = styled.div`
  display: flex;
  align-items: center;
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  padding: 0.25rem;
  margin-left: auto;

  @media (max-width: ${theme.breakpoints.md}) {
    margin-left: 0;
  }
`;

const IconButton = styled.button<{ $active: boolean }>`
  padding: 0.375rem;
  border-radius: ${theme.radii.sm};
  color: ${({ $active }) => ($active ? theme.colors.primary : theme.colors.textMuted)};
  background: ${({ $active }) => ($active ? theme.colors.primaryGlow : "transparent")};
  transition: all ${theme.transitions.fast};
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    color: ${({ $active }) => ($active ? theme.colors.primary : theme.colors.text)};
    background: ${({ $active }) => ($active ? theme.colors.primaryGlow : theme.colors.surfaceHover)};
  }
`;

export function TaskFiltersBar({ filters, onChange, viewMode, onViewChange }: TaskFiltersProps) {
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ search: e.target.value || undefined, page: 1 });
  };

  const handleStatus = (done: boolean | undefined) => {
    onChange({ done, page: 1 });
  };

  const handleSort = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const [sortBy, order] = e.target.value.split("-") as ["createdAt" | "title", "asc" | "desc"];
    onChange({ sortBy, order });
  };

  return (
    <FiltersWrapper>
      <SearchWrapper>
        <Input
          id="task-search"
          placeholder="Buscar tarefas..."
          value={filters.search ?? ""}
          onChange={handleSearch}
          icon={
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          }
        />
      </SearchWrapper>

      <FilterGroup role="group" aria-label="Filtro por status">
        <FilterBtn $active={filters.done === undefined} onClick={() => handleStatus(undefined)}>
          Todas
        </FilterBtn>
        <FilterBtn $active={filters.done === false} onClick={() => handleStatus(false)}>
          Pendentes
        </FilterBtn>
        <FilterBtn $active={filters.done === true} onClick={() => handleStatus(true)}>
          Concluídas
        </FilterBtn>
      </FilterGroup>

      <SortSelect
        value={`${filters.sortBy ?? "createdAt"}-${filters.order ?? "desc"}`}
        onChange={handleSort}
        aria-label="Ordenação"
      >
        <option value="createdAt-desc">Mais recentes</option>
        <option value="createdAt-asc">Mais antigas</option>
        <option value="title-asc">Título A-Z</option>
        <option value="title-desc">Título Z-A</option>
      </SortSelect>

      <ViewToggleGroup role="group" aria-label="Alternar visualização">
        <IconButton
          $active={viewMode === "grid"}
          onClick={() => onViewChange("grid")}
          aria-label="Visualização em grade"
          title="Grade"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7"></rect>
            <rect x="14" y="3" width="7" height="7"></rect>
            <rect x="14" y="14" width="7" height="7"></rect>
            <rect x="3" y="14" width="7" height="7"></rect>
          </svg>
        </IconButton>
        <IconButton
          $active={viewMode === "table"}
          onClick={() => onViewChange("table")}
          aria-label="Visualização em lista"
          title="Lista"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="8" y1="6" x2="21" y2="6"></line>
            <line x1="8" y1="12" x2="21" y2="12"></line>
            <line x1="8" y1="18" x2="21" y2="18"></line>
            <line x1="3" y1="6" x2="3.01" y2="6"></line>
            <line x1="3" y1="12" x2="3.01" y2="12"></line>
            <line x1="3" y1="18" x2="3.01" y2="18"></line>
          </svg>
        </IconButton>
      </ViewToggleGroup>
    </FiltersWrapper>
  );
}
