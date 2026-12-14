import { HelpCenter } from "@/components/Help/HelpCenter";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Help Center",
  description:
    "Learn how to discover color palettes, bring them to life through interactive visualization in real interfaces, and manage your account.",
  path: "/help-center",
});

export default function HelpCenterPage() {
  return <HelpCenter />;
}
