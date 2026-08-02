import type { Metadata } from "next";
import { Instrument_Serif, Inter, IBM_Plex_Mono, Geist } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";
import { cn } from "@/lib/utils";

const displayFont = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic", "normal"],
  variable: "--font-display",
});

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const monoFont = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Minionite — Your AI Travel Companion",
  description:
    "Plan your next journey with AI. Minionite discovers hotels, destinations, and builds complete itineraries in seconds.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(displayFont.variable, monoFont.variable, "font-sans", geist.variable)}
    >
      <body className="font-sans">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <div className="ambient-glow" aria-hidden="true" />
          <div className="relative z-10">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
