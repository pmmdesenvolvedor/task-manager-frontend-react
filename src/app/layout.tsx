import type { Metadata } from "next";
import { StyledComponentsRegistry } from "@/providers/StyledComponentsRegistry";
import { QueryProvider } from "@/providers/QueryProvider";
import { AuthProvider } from "@/providers/AuthProvider";
import { CustomThemeProvider } from "@/providers/CustomThemeProvider";
import { GlobalStyles } from "@/styles/GlobalStyles";

export const metadata: Metadata = {
  title: {
    template: "%s | Task Manager",
    default: "Task Manager — Painel de Controle",
  },
  description:
    "Painel de controle para gerenciamento de tarefas. Visualize, crie e organize suas tarefas com eficiência.",
  keywords: ["task manager", "gerenciamento", "tarefas", "dashboard"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('@TaskManager:theme');
                  if (theme === 'dark' || theme === 'light') {
                    document.documentElement.setAttribute('data-theme', theme);
                  } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
                    document.documentElement.setAttribute('data-theme', 'light');
                  } else {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        <StyledComponentsRegistry>
          <CustomThemeProvider>
            <GlobalStyles />
            <QueryProvider>
              <AuthProvider>{children}</AuthProvider>
            </QueryProvider>
          </CustomThemeProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
