import type { Metadata } from "next";

import { Footer, Header } from "@/components/shared";
import { ThemeProvider } from "@/components/shared/providers/theme-provider";

import "./globals.css";

export const metadata: Metadata = {
  title: "Wamac Assessment",
  description: "Wamac Assessment - Frontend",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full antialiased">
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <ThemeProvider>
          <Header />

          <main>{children}</main>

          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
