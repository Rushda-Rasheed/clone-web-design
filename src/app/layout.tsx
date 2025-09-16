import "./globals.css";
import { syne, plex, robotoCondensed } from "@/fonts";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${plex.variable} ${robotoCondensed.variable} `}
    >
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
