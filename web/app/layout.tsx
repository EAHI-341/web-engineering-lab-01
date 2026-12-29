import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Campus Lost & Found Board",
  description: "A campus platform to report and find lost belongings.",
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
          <h1>Campus Lost & Found</h1>
          <nav>
            <Link href="/">Home</Link>
            {" | "}
            <Link href="/items">Lost & Found</Link>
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
          <p>Campus Lost & Found Board | Web Engineering Lab</p>
        </footer>
      </body>
    </html>
  );
}
