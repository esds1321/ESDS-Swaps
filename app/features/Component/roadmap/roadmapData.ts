import type { RoadmapQuarter } from "./types";

export const roadmapData: RoadmapQuarter[] = [
  {
    id: "2026-q1",
    year: 2026,
    quarter: "Q1",
    title: "Foundation",
    subtitle: "Building the core infrastructure of the ESDS ecosystem.",
    status: "completed",
    progress: 100,

    features: [
      {
        title: "Website Launch",
        description:
          "Official ESDS website with responsive user interface.",
      },
      {
        title: "Swap V1",
        description:
          "Initial decentralized token swap powered by Delora Protocol.",
      },
      {
        title: "Wallet Connect",
        description:
          "Support for secure non-custodial wallet connections.",
      },
      {
        title: "Multi-Chain Support",
        description:
          "Enable multiple blockchain networks for asset swapping.",
      },
      {
        title: "Privacy Agreement",
        description:
          "Integrated legal consent flow before accessing the protocol.",
      },
      {
        title: "Responsive UI",
        description:
          "Optimized experience across desktop, tablet, and mobile devices.",
      },
    ],
  },

  {
    id: "2026-q2",
    year: 2026,
    quarter: "Q2",
    title: "AI Ecosystem",
    subtitle:
      "Introducing AI-powered tools to simplify DeFi interactions.",
    status: "progress",
    progress: 55,

    features: [
      {
        title: "AI Agency",
        description:
          "Conversational AI assistant for blockchain and DeFi.",
      },
      {
        title: "Wallet Analyzer",
        description:
          "Analyze wallet activity and portfolio insights.",
      },
      {
        title: "Contract Audit",
        description:
          "AI-assisted smart contract security review.",
      },
      {
        title: "Token Scanner",
        description:
          "Scan tokens for liquidity, holders, and risk indicators.",
      },
      {
        title: "Portfolio AI",
        description:
          "Track and summarize digital asset performance.",
      },
      {
        title: "Market Analyzer",
        description:
          "AI-generated market summaries and trend analysis.",
      },
      {
        title: "Trading Assistant",
        description:
          "Provide trading suggestions based on market conditions.",
      },
    ],
  },

  {
    id: "2026-q3",
    year: 2026,
    quarter: "Q3",
    title: "DeFi Expansion",
    subtitle:
      "Expanding the ESDS protocol with additional DeFi products.",
    status: "planned",
    progress: 20,

    features: [
      {
        title: "Liquidity Pool",
        description:
          "Provide liquidity and earn protocol rewards.",
      },
      {
        title: "Yield Farming",
        description:
          "Stake LP tokens to receive additional incentives.",
      },
      {
        title: "Cross-Chain Bridge",
        description:
          "Transfer supported assets across multiple networks.",
      },
      {
        title: "Limit Orders",
        description:
          "Execute swaps automatically at target prices.",
      },
      {
        title: "Portfolio Dashboard",
        description:
          "Unified dashboard for assets, pools, and earnings.",
      },
    ],
  },

  {
    id: "2026-q4",
    year: 2026,
    quarter: "Q4",
    title: "Ecosystem Growth",
    subtitle:
      "Growing the ESDS ecosystem through governance and developer tools.",
    status: "planned",
    progress: 0,

    features: [
      {
        title: "Governance",
        description:
          "Community voting for protocol proposals and upgrades.",
      },
      {
        title: "Developer API",
        description:
          "Public APIs for integrating ESDS services.",
      },
      {
        title: "SDK",
        description:
          "Developer toolkit for building on ESDS infrastructure.",
      },
      {
        title: "Launchpad",
        description:
          "Support new blockchain projects and token launches.",
      },
      {
        title: "Mobile Application",
        description:
          "Native mobile app for managing the ESDS ecosystem.",
      },
      {
        title: "Analytics Platform",
        description:
          "Advanced analytics and ecosystem monitoring.",
      },
    ],
  },
];