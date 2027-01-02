import "../globals.css";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import SiteShell from "@/components/site-shell";
import en from "@/lib/i18n/en";
import { buildMetadata } from "@/lib/seo";

const display = Red_Hat_Display({
  subsets: ["latin"],
  variable: "--font-display",
});
const text = Red_Hat_Text({ subsets: ["latin"], variable: "--font-text" });

export const metadata = buildMetadata(en);

export default function EnglishLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteShell
      dictionary={en}
      fontClassName={`${display.variable} ${text.variable}`}
    >
      {children}
    </SiteShell>
  );
}
