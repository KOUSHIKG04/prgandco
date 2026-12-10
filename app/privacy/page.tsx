import { TextPage, textPageMetadata } from "@/features/pages/TextPage";

export const metadata = textPageMetadata("privacy");

export default function PrivacyPage() {
  return <TextPage slug="privacy" />;
}
