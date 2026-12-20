import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Демоэкзамен — 09.02.07",
  description:
    "Теория, разбор и задания для подготовки к демоэкзамену по специальности 09.02.07 Информационные системы и программирование",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <Link
              href="/"
              className="text-sm font-semibold tracking-tight text-foreground"
            >
              IT.DemoEx
            </Link>
            <nav className="flex items-center gap-6 text-sm text-muted">
              <Link href="/" className="transition-colors hover:text-foreground">
                Главная
              </Link>
              <Link
                href="/variants"
                className="transition-colors hover:text-foreground"
              >
                Варианты
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-6">{children}</main>
        <footer className="mt-24 border-t border-border">
          <div className="mx-auto max-w-5xl px-6 py-8 text-sm text-muted">
            E-mail
          </div>
        </footer>
      </body>
    </html>
  );
}