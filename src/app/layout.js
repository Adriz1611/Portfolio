import "./globals.css";
import "./journal.css";
import { ThemeProvider } from "next-themes";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata = {
  metadataBase: new URL("https://adriz.me"),
  title: "Adrij Bhadra — Software engineer & generalist",
  description:
    "Adrij's engineering journal. Work at LTM in Bengaluru, full-stack projects, DevOps, generative AI and a Linux homelab.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    title: "This is Adrij!",
    images: ["/journal/share.jpg"],
  },
  twitter: { card: "summary_large_image" },
};
export default function Layout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
