import type { Metadata } from "next";
import GlobalNavbar from "@/components/GlobalNavbar";
import "./tailwind.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Physics Lab | CBSE Class 11 & 12 Physics",
  description: "Interactive physics simulations and learning curriculum for Class 11 and 12",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-white text-zinc-900 antialiased select-none font-sans">
        <GlobalNavbar />
        <div className="flex-1 flex flex-col relative z-0">
          {children}
        </div>
      </body>
    </html>
  );
}
