import type { Metadata } from "next";
import { Lato, Old_Standard_TT } from "next/font/google";
import "./globals.css";

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

const oldStandard = Old_Standard_TT({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Latin Dance Studio | Lesrooster",
  description:
    "Ontdek het actuele lesrooster voor Salsa, Bachata en Kizomba bij The Latin Dance Studio in Eindhoven.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className={`${lato.variable} ${oldStandard.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
