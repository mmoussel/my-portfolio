import "../../globals.css";
import { Alexandria, Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import SiteShell from "@/components/site-shell";
import ar from "@/lib/i18n/ar";
import { buildMetadata } from "@/lib/seo";

// Latin words keep the English page's fonts, and Arabic falls through to
// Alexandria. The size-adjusted Arial fallback is off because it has Arabic
// letters and would be picked first.
const display = Red_Hat_Display({
  subsets: ["latin"],
  variable: "--font-display",
  adjustFontFallback: false,
});
const text = Red_Hat_Text({
  subsets: ["latin"],
  variable: "--font-text",
  adjustFontFallback: false,
});
const arabic = Alexandria({ subsets: ["arabic"], variable: "--font-arabic" });

export const metadata = buildMetadata(ar);

export default function ArabicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteShell
      dictionary={ar}
      fontClassName={`${display.variable} ${text.variable} ${arabic.variable}`}
    >
      {children}
    </SiteShell>
  );
}
