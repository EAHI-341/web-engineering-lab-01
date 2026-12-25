import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Web Engineering Lab",
  description: "Web Engineering Lab 07",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content">Skip to content</a>

        <header>
          <h1>Web Engineering Lab</h1>
          <nav>
            <Link href="/">Home</Link>
            {" | "}
            <Link href="/office-hours">Office Hours</Link>
            {" | "}
            <Link href="/feedback">Feedback</Link>
            {" | "}
            <Link href="/register">Register</Link>
            {" | "}
            <Link href="/account">My account</Link>
          </nav>
        </header>

        <main id="main-content">{children}</main>

        <footer>
          <p>Web Engineering Lab 07</p>
        </footer>
      </body>
    </html>
  );
}
