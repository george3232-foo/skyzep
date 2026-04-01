import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CMS Admin | SkyZep",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
