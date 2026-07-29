import type { Metadata } from "next";

import RoadmapPage from "@/app/features/Component/roadmap/RoadmapPage";

export const metadata: Metadata = {
  title: "Roadmap | ESDS Swap",
  description:
    "Explore the ESDS Swap development roadmap, upcoming milestones, AI integration, DeFi ecosystem expansion, and long-term vision.",
};

export default function Page() {
  return <RoadmapPage />;
}