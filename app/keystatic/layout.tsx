import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { editorEnabled } from "@/lib/keystatic";
import KeystaticApp from "./keystatic";

export const metadata: Metadata = {
  title: "Editor",
  robots: { index: false, follow: false },
};

/** Keystatic editing screen. Renders its own interface instead of the site pages. */
export default function KeystaticLayout() {
  if (!editorEnabled) notFound();
  return <KeystaticApp />;
}
