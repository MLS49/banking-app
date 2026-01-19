import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import QueryProvider from "@/components/QueryProvider";

export const metadata: Metadata = {
  title: "Banking System",
  description: "Banking system frontend",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <QueryProvider>
          <nav className="bg-blue-600 text-white p-4">
            <div className="container mx-auto flex gap-6">
              <Link href="/" className="hover:underline">Customers</Link>
              <Link href="/accounts" className="hover:underline">Accounts</Link>
              <Link href="/transactions" className="hover:underline">Transactions</Link>
            </div>
          </nav>
          <main className="container mx-auto p-4">
            {children}
          </main>
        </QueryProvider>
      </body>
    </html>
  );
}
