"use client";
import styled from "styled-components";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { theme } from "@/styles/theme";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { useAuth } from "@/hooks/useAuth";
import { Spinner } from "@/components/ui/Spinner";

const LayoutWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background: ${theme.colors.bg};
`;

const MainContent = styled.main`
  margin-left: 240px;
  flex: 1;
  min-height: 100vh;
  display: flex;
  flex-direction: column;

  @media (max-width: ${theme.breakpoints.lg}) {
    margin-left: 0;
  }
`;

const PageContent = styled.div`
  flex: 1;
  padding: 2rem;
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;

  @media (max-width: ${theme.breakpoints.md}) {
    padding: 1.25rem;
  }
`;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return <Spinner fullPage />;
  }

  if (!isAuthenticated) return null;

  return (
    <LayoutWrapper>
      <Sidebar />
      <MainContent>
        <Header />
        <PageContent>{children}</PageContent>
      </MainContent>
    </LayoutWrapper>
  );
}
