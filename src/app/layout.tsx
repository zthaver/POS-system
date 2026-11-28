import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "POS Workspace",
  description: "Point-of-sale application starter",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
