import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Apa Itu AI Agent?",
  description: "Penjelasan interaktif mengenai konsep AI agent dan contohnya."
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
