import { HelpCenter } from "@/components/Help/HelpCenter";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Help Center",
  description:
    "Learn how to discover color palettes through topic pages and Explore, preview them in the visualizer, and manage your Palettiq account.",
  path: "/help-center",
});

export default function HelpCenterPage() {
  return <HelpCenter />;
}
