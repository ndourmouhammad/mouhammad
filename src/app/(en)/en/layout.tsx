import type { ReactNode } from "react";
import { RootDocument } from "@/components/RootDocument";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("en");

export default function EnLayout({ children }: { children: ReactNode }) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
