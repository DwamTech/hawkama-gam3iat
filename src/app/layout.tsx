import type { Metadata } from "next";
import "@fontsource/cairo/400.css";
import "@fontsource/cairo/600.css";
import "@fontsource/cairo/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "حوكمة | إدارة الجمعيات والأوقاف",
  description: "حوكمة، نظام برمجي لإدارة الجمعيات والأوقاف وحلول رقمية تدعم تنظيم العمل المؤسسي والوضوح والشفافية.",
  applicationName: "حوكمة",
  icons: {
    icon: { url: "/hero/logo_mark.png", type: "image/png" },
    apple: { url: "/hero/logo_mark.png", type: "image/png" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
