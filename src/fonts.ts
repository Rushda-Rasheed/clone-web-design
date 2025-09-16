import { Syne, IBM_Plex_Sans, Roboto_Condensed } from "next/font/google";

export const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-syne",
  
});

export const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-plex",
});

export const robotoCondensed = Roboto_Condensed({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-roboto-condensed",
});
