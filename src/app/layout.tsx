import type { Metadata } from "next";
import { Inter, Lexend_Deca } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-body'
});

const lexendDeca = Lexend_Deca({
  subsets: ['latin'],
  variable: '--font-headline',
})

export const metadata: Metadata = {
  title: "Club Central",
  description: "Streamline Your Club, Amplify Your Impact",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${lexendDeca.variable}`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
