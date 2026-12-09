import type { Metadata } from "next";

import { HelpCenter } from "@/components/Help/HelpCenter";

export const metadata: Metadata = {
  title: "Help Center",
  description:
    "Find answers and helpful guides about exploring color palettes, visualizing designs, managing your account, and using Palettiq.",
  alternates: {
    canonical: "https://www.palettiq.net/help-center",
  },
};

export default function HelpCenterPage() {
  return <HelpCenter />;
}
