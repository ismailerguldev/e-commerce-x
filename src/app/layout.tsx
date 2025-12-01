import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import "@/core/styles/globals.css"
import { ThemeProvider } from "@/components/theme-provider";
import StarsCanvas from "@/components/layout/star-background";
import SmoothScrolling from "@/components/SmoothScroll";
import StoreProvider from "./StoreProvider";
import { Toaster } from "react-hot-toast"
export const metadata: Metadata = {
  title: "E-Commerce X",
  description: "An E-Commerce App For My CV.",
};
const RubikFont = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
})
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${RubikFont.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <SmoothScrolling>
            <StoreProvider>
              {children}
              <Toaster position="top-center"
                reverseOrder={false}
              />
            </StoreProvider>
          </SmoothScrolling>
          <StarsCanvas />
        </ThemeProvider>

      </body>
    </html>
  );
}
