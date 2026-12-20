import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Демоэкзамен 09.02.07",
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
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
            <Link
              href="/"
              className="text-base font-bold tracking-tight text-accent"
            >
              IT.DemoEx
            </Link>
            <nav className="flex items-center gap-8 text-sm font-medium">
              <Link href="/" className="text-muted hover:text-accent">
                Главная
              </Link>
              <Link href="/variants" className="text-muted hover:text-accent">
                Варианты
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-6">{children}</main>
        <footer className="mt-32 border-t border-border">
          <div className="mx-auto max-w-7xl px-6 py-10 text-sm text-muted">
            E-mail
          </div>
        </footer>
      </body>
    </html>
  );
}