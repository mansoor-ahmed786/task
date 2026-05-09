import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Task Manager",
  description: "A mobile-first AI task manager with voice capture and smart parsing."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <main className="min-h-dvh w-full px-0 py-0 sm:grid sm:place-items-center sm:px-6 sm:py-8">
          <section className="relative mx-auto flex min-h-dvh w-full max-w-[430px] flex-col overflow-hidden bg-white/64 shadow-none backdrop-blur-2xl sm:min-h-[860px] sm:rounded-[38px] sm:border sm:border-white/70 sm:shadow-phone">
            <div className="pointer-events-none absolute inset-x-0 top-0 z-20 hidden h-7 bg-black/5 sm:block" />
            <div className="pointer-events-none absolute left-1/2 top-3 z-30 hidden h-1.5 w-24 -translate-x-1/2 rounded-full bg-black/12 sm:block" />
            {children}
          </section>
        </main>
      </body>
    </html>
  );
}
