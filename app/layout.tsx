import Header from "@/components/header";
import "./globals.css";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import ActiveSectionContextProvider from "@/context/active-section-context";
import Background3D from "@/components/background-3d";
import Footer from "@/components/footer";
import ThemeSwitch from "@/components/theme-switch";
import ThemeContextProvider from "@/context/theme-context";
import MotionProvider from "@/context/motion-provider";
import { Toaster } from "react-hot-toast";

const display = Red_Hat_Display({
  subsets: ["latin"],
  variable: "--font-display",
});
const text = Red_Hat_Text({ subsets: ["latin"] });

// Light is the default. Only a saved choice turns dark on, before first paint.
const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

export const metadata = {
  title: "Mustafa | Personal Portfolio",
  description: "Mustafa is a senior full-stack engineer building fintech and e-commerce products across web, mobile and backend.",
  // "cover" is what gives env(safe-area-inset-*) real values.
  viewport: { width: "device-width", initialScale: 1, viewportFit: "cover" },
  // Matches the header. The theme context updates it when dark is on.
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} motion-safe:!scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest" />
      </head>

      <body className={`${text.className} bg-ground text-ink relative`}>
        <Background3D />

        <ThemeContextProvider>
          <MotionProvider>
            <ActiveSectionContextProvider>
              <Header />
              {children}
              <Footer />

              <Toaster position="top-right" />
              <ThemeSwitch />
            </ActiveSectionContextProvider>
          </MotionProvider>
        </ThemeContextProvider>
      </body>
    </html>
  );
}
