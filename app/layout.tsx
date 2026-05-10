import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "./_components/ui/Navigation";
import Logo from "./_components/ui/Logo";

export const metadata: Metadata = {
  title: {
    template: "%s | AgiStar Website",
    default: "AgiStar Website",
  },
  description: "The AgiStar Hotel made for everyone.",
};

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <header className="px-6 py-5 border-b border-b-pry-950 bor">
          <div className="flex justify-between items-center w-[90%] mx-auto">
            <Logo />
            <Navigation />
          </div>
        </header>
        <div className="flex-1 px-6 py-12">
          <main className="w-[90%] max-w-[90%] mx-auto"> {children}</main>
        </div>
      </body>
    </html>
  );
}
