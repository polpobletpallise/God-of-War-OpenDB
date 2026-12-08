import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Footer from "@/components/footer";
import Navigation from "@/components/nav";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s – GoW OpenDB",
    default: "God of War OpenDB"
  },
  description: "Community database for God of War games and history.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.className} h-full antialiased scroll-smooth max-w-dvw overflow-w-hidden`}
      suppressHydrationWarning
    >
      <body className="bg-background text-foreground">
        <ThemeProvider
          defaultTheme="dark"
          attribute="class"
          themes={["light", "dark", "greek", "norse"]}
        >
          <Navigation />
          <main className="h-full min-h-dvh relative mt-16">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html >
  );
}
