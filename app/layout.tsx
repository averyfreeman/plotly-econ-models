import type { Metadata } from "next";
import type { PropsWithChildren } from "react";
import { Provider } from "@/components/ui/provider";
import { SiteHeader } from "@/src/components/site-navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: "Economic Policy Scenario Lab",
  description:
    "An interactive, illustrative view of supplied economic policy scenarios.",
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Provider>
          <SiteHeader />
          {children}
        </Provider>
      </body>
    </html>
  );
}
