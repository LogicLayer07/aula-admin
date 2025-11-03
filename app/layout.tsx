import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";

const moderatFont = localFont({
  src: "../public/fonts/Moderat-Regular.otf",
  variable: "--font-moderat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aula Admin",
  description:
    "Admin Site for Aula — manage courses, users, and content with secure, role-based access.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={moderatFont.variable}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
