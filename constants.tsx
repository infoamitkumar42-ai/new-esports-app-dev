import React from 'react';
import { 
    StarIcon, 
    LinesIcon, 
    MonitorIcon, 
    PlusIcon, 
    BarChartIcon, 
    ShieldIcon 
} from './components/Icons';

export const FEATURES_DATA = [
  {
    icon: <StarIcon />,
    title: "Skill-Based Matchmaking",
    description: "ELO-rated ladders and adaptive brackets ensure fair competition across titles.",
    tags: ["Real-time", "Transparent"]
  },
  {
    icon: <LinesIcon />,
    title: "Global Reach, Local Taste",
    description: "Host tournaments in regional languages and cater to Indian player preferences.",
    tags: ["Multi-language", "Low-latency"]
  },
  {
    icon: <MonitorIcon />,
    title: "Transparent Rewards",
    description: "Clear prize distributions, anti-cheat, and certified results for every match.",
    tags: ["Anti-cheat", "Certified"]
  },
  {
    icon: <PlusIcon />,
    title: "Live Streaming & Analytics",
    description: "Broadcast-quality streams with built-in replays, leaderboards, and heatmaps.",
    tags: ["Replays", "Heatmaps"]
  },
  {
    icon: <BarChartIcon />,
    title: "Creator Economy",
    description: "Earn from commentary, analysis, and highlights with built-in monetization.",
    tags: ["Monetization", "UGC"]
  },
  {
    icon: <ShieldIcon />,
    title: "Secure & Verified",
    description: "Web3-grade security, encrypted payments, and verified pro accounts.",
    tags: ["2FA", "Zero-Knowledge"]
  }
];
