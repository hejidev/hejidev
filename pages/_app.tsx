// pages/_app.tsx
import AdminShortcut from "@/components/admin/AdminShortcut";
import { ThemeProvider } from "@/components/theme-provider";
import { inter, outfit } from "@/lib/fonts";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Toaster } from "sonner";
import { cn } from "@/lib/utils";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider>
      <div className={cn(inter.variable, outfit.variable, "font-sans")}>
        <AdminShortcut />
        <Component {...pageProps} />
        <Toaster position="top-right" richColors />
      </div>
    </ThemeProvider>
  );
}
