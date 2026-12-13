import { HelpCenter } from "@/components/Help/HelpCenter";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Help Center",
  description:
    "Find answers and helpful guides about exploring color palettes, visualizing designs, managing your account, and using Palettiq.",
  path: "/help-center",
});

export default function HelpCenterPage() {
  return <HelpCenter />;
}
