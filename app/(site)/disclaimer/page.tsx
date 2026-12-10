import { TextPage, textPageMetadata } from "@/features/pages/TextPage";

export const metadata = textPageMetadata("disclaimer");

export default function DisclaimerPage() {
  return <TextPage slug="disclaimer" />;
}
