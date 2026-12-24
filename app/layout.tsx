import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "../components/header";
import ActiveSectionContextProvider from "@/context/active-section-context";
import Footer from "@/components/footer";
import ThemeSwitch from "@/components/theme-switch";
import Toast from "@/components/toast";
import { ToastContextProvider } from "@/context/toast-context";

const inter = Inter({ subsets: ["latin"] });

const title = "Fadil Ardiansyah | .NET Full-Stack Developer";
const description =
  "I build, maintain, and support enterprise web applications with C#/.NET, React/TypeScript, and PostgreSQL, from new features to root cause analysis in production.";
const siteHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export const metadata: Metadata = {
  metadataBase: new URL(
    siteHost ? `https://${siteHost}` : "http://localhost:3000",
  ),
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="!scroll-smooth" data-scroll-behavior="smooth">
      <body
        className={`${inter.className} relative bg-gray-50 pt-28 text-gray-950 dark:bg-gray-900
        dark:text-gray-50 dark:text-opacity-90`}
      >
        {/* gradient backgroud effect */}
        <div
          className="absolute right-[11rem] top-[-6rem] -z-10 h-[31.25rem] w-[31.25rem] 
        rounded-full bg-[#fbe2e3] blur-[10rem] dark:bg-[#946263] sm:w-[68.75rem]"
        ></div>
        <div
          className="2xl:left[-5rem] absolute left-[-35rem] top-[-1rem] -z-10 h-[31.25rem] 
        w-[50rem] rounded-full bg-[#dbd7fd] blur-[10rem] dark:bg-[#676394] sm:w-[68.75rem]
        md:left-[-33rem] lg:left-[-28rem] xl:left-[-15rem]
        "
        ></div>

        <ActiveSectionContextProvider>
          <ToastContextProvider>
            {/* header */}
            <Header />

            {/* main content */}
            {children}

            {/* footer */}
            <Footer />

            {/* toast notification */}
            <Toast />

            {/* theme switch */}
            <ThemeSwitch />
          </ToastContextProvider>
        </ActiveSectionContextProvider>
      </body>
    </html>
  );
}
