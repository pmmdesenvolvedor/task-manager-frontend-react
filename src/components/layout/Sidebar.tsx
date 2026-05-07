"use client";
import styled from "styled-components";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { theme } from "@/styles/theme";
import { useAuth } from "@/hooks/useAuth";

const NAV_ITEMS = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </svg>
    ),
  },
  {
    href: "/tasks",
    label: "Tarefas",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
      </svg>
    ),
  },
  {
    href: "/tasks/new",
    label: "Nova Tarefa",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="16" />
        <line x1="8" y1="12" x2="16" y2="12" />
      </svg>
    ),
  },
];

const SidebarWrapper = styled.aside`
  width: 240px;
  min-height: 100vh;
  background: ${theme.colors.surface};
  border-right: 1px solid ${theme.colors.border};
  display: flex;
  flex-direction: column;
  padding: 1.5rem 0;
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  z-index: ${theme.zIndex.sidebar};

  @media (max-width: ${theme.breakpoints.lg}) {
    display: none;
  }
`;

const Logo = styled.div`
  padding: 0 1.5rem 2rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const LogoIcon = styled.div`
  width: 36px;
  height: 36px;
  border-radius: ${theme.radii.md};
  background: ${theme.gradients.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: ${theme.shadows.glow};
`;

const LogoText = styled.span`
  font-size: ${theme.typography.fontSizes.lg};
  font-weight: ${theme.typography.fontWeights.bold};
  background: ${theme.gradients.primary};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const NavSection = styled.nav`
  flex: 1;
  padding: 0 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const NavLabel = styled.span`
  font-size: ${theme.typography.fontSizes.xs};
  font-weight: ${theme.typography.fontWeights.semibold};
  color: ${theme.colors.textMuted};
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 0 0.75rem;
  margin-bottom: 0.5rem;
  display: block;
`;

const NavLink = styled(Link)<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.625rem 0.875rem;
  border-radius: ${theme.radii.md};
  font-size: ${theme.typography.fontSizes.sm};
  font-weight: ${({ $active }) =>
    $active
      ? theme.typography.fontWeights.semibold
      : theme.typography.fontWeights.normal};
  color: ${({ $active }) =>
    $active ? theme.colors.primary : theme.colors.textSecondary};
  background: ${({ $active }) =>
    $active ? theme.colors.primaryGlow : "transparent"};
  border: 1px solid
    ${({ $active }) => ($active ? theme.colors.primary + "30" : "transparent")};
  transition: all ${theme.transitions.base};

  &:hover {
    color: ${theme.colors.text};
    background: ${theme.colors.surfaceHover};
  }

  svg {
    flex-shrink: 0;
    color: ${({ $active }) =>
      $active ? theme.colors.primary : theme.colors.textMuted};
    transition: color ${theme.transitions.fast};
  }

  &:hover svg {
    color: ${theme.colors.text};
  }
`;

const ActiveBar = styled.span`
  width: 3px;
  height: 16px;
  border-radius: ${theme.radii.full};
  background: ${theme.gradients.primary};
  margin-left: auto;
`;

const UserSection = styled.div`
  padding: 1rem 1.25rem;
  border-top: 1px solid ${theme.colors.border};
  margin: 0 0.75rem;
`;

const UserCard = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.625rem;
  border-radius: ${theme.radii.md};
  background: ${theme.colors.surfaceHover};
`;

const Avatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${theme.gradients.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${theme.typography.fontSizes.sm};
  font-weight: ${theme.typography.fontWeights.bold};
  color: white;
  flex-shrink: 0;
`;

const UserInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

const UserEmail = styled.p`
  font-size: ${theme.typography.fontSizes.xs};
  color: ${theme.colors.textSecondary};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const LogoutBtn = styled.button`
  color: ${theme.colors.textMuted};
  padding: 0.25rem;
  border-radius: ${theme.radii.sm};
  transition: color ${theme.transitions.fast};

  &:hover {
    color: ${theme.colors.danger};
  }
`;

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const initials = user?.email?.charAt(0).toUpperCase() ?? "U";

  return (
    <SidebarWrapper>
      <Logo>
        <LogoIcon>
          <svg
            width="20"
            height="20"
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
        <LogoText>TaskManager</LogoText>
      </Logo>

      <NavSection>
        <NavLabel>Menu</NavLabel>
        {NAV_ITEMS.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <NavLink key={item.href} href={item.href} $active={isActive}>
              {item.icon}
              {item.label}
              {isActive && <ActiveBar />}
            </NavLink>
          );
        })}
      </NavSection>

      <UserSection>
        <UserCard>
          <Avatar>{initials}</Avatar>
          <UserInfo>
            <UserEmail title={user?.email}>{user?.email}</UserEmail>
          </UserInfo>
          <LogoutBtn onClick={logout} title="Sair" aria-label="Sair da conta">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
              <polyline points="16,17 21,12 16,7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </LogoutBtn>
        </UserCard>
      </UserSection>
    </SidebarWrapper>
  );
}
