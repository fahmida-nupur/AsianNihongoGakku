import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Asian nihongo gakku",
  description: "Japanese Language and Visa Consaltancy Center",
  icons: {
    icon: "/asian.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning className="scroll-smooth antialiased overflow-x-clip m-0 p-0">
      <body dir="ltr" className="min-h-screen w-full max-w-full overflow-x-clip bg-white dark:bg-black transition-colors duration-300 text-slate-800 dark:text-slate-100 m-0 p-0">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
