import { Manrope, Sora } from "next/font/google";
import ThemeManager from "./components/themeManager";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata = {
  title: "GoDomain | EdTech Driving Academy",
  description:
    "Modern driving education platform for classes, study materials, and model town simulation.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sora.className} ${manrope.className} antialiased`}>
        <ThemeManager />
        {children}
      </body>
    </html>
  );
}
