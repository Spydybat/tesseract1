"use client";

import React, { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  BarChart3,
  ChevronDown,
  ChevronRight,
  Eye,
  HelpCircle,
  Home,
  Megaphone,
  Plus,
  Search,
  Settings,
  Wallet,
  Zap,
} from "lucide-react";
import { ScrollReveal } from "./MotionPrimitives";
import { InstagramIcon, SpotifyIcon, TikTokIcon, XSocialIcon, YouTubeIcon } from "./SocialIcons";
import { TesseractIcon, TesseractWordmark } from "./TesseractLogo";
import type { ActiveModalType } from "./LandingModals";

type DashboardTab = "launch" | "track" | "verify";
type DashboardScreen = "dashboard" | "campaigns" | "analytics";
type StatusFilter = "all" | "draft" | "in-review" | "scheduled" | "live" | "ended";
type Timeframe = "7d" | "30d" | "90d" | "all";
type SplitMode = "daily" | "cumulative";

interface CampaignEntry {
  name: string;
  cover?: string;
  isBrandLogo?: boolean;
  platforms: ("tiktok" | "instagram" | "youtube" | "x")[];
  date: string;
  views: string;
  dashboardViews?: string;
  spent: string;
  progress: number;
  status: "live" | "draft" | "in-review" | "scheduled" | "ended";
}

const CAMPAIGNS: CampaignEntry[] = [
  {
    name: "Joe Rogan [CLIPPING]",
    cover: "/landing/campaigns/joe-rogan.jpg",
    platforms: ["tiktok"],
    date: "22 Sep 2026",
    views: "310K",
    dashboardViews: "4.8M",
    spent: "$2,500",
    progress: 17,
    status: "live",
  },
  {
    name: "Assassins Creed [TIKTOK/INSTAGRAM]",
    cover: "/landing/campaigns/assassins-creed.jpg",
    platforms: ["tiktok", "instagram"],
    date: "20 Sep 2026",
    views: "1.2M",
    dashboardViews: "6.0M",
    spent: "$6,000",
    progress: 32,
    status: "live",
  },
  {
    name: "Yeat - Back Home [EDITS V6]",
    cover: "/landing/campaigns/yeat.jpg",
    platforms: ["tiktok"],
    date: "18 Sep 2026",
    views: "980K",
    spent: "$4,500",
    progress: 33,
    status: "live",
  },
  {
    name: "Michael Jackson [CLIPPING] TIKTOK",
    cover: "/landing/campaigns/michael-jackson.jpg",
    platforms: ["tiktok", "youtube"],
    date: "16 Sep 2026",
    views: "760K",
    spent: "$3,000",
    progress: 38,
    status: "live",
  },
  {
    name: "OhnePixel [CLIPPING]",
    cover: "/landing/campaigns/ohnepixel.jpg",
    platforms: ["tiktok", "instagram", "x"],
    date: "14 Sep 2026",
    views: "2.1M",
    spent: "$8,000",
    progress: 42,
    status: "live",
  },
  {
    name: "Taylor Swift [CLIPPING]",
    cover: "/landing/campaigns/taylor-swift.jpg",
    platforms: ["tiktok", "instagram"],
    date: "12 Sep 2026",
    views: "810K",
    spent: "$4,500",
    progress: 56,
    status: "live",
  },
  {
    name: "TESSARACT [UGC]",
    isBrandLogo: true,
    platforms: ["tiktok", "instagram"],
    date: "10 Sep 2026",
    views: "1.6M",
    spent: "$6,000",
    progress: 62,
    status: "live",
  },
];

const STATUS_TABS: { value: StatusFilter; label: string; count: string }[] = [
  { value: "all", label: "All", count: "99+" },
  { value: "draft", label: "Draft", count: "6" },
  { value: "in-review", label: "In review", count: "1" },
  { value: "scheduled", label: "Scheduled", count: "1" },
  { value: "live", label: "Live", count: "7" },
  { value: "ended", label: "Ended", count: "92" },
];

const TIMEFRAME_DATA: Record<
  Timeframe,
  {
    views: string;
    viewsMillions: number;
    spent: string;
    spentAmount: number;
    path: string;
    endY: number;
    yLabels: string[];
    xLabels: string[];
  }
> = {
  "7d": {
    views: "21.6M",
    viewsMillions: 21.6,
    spent: "$32,788",
    spentAmount: 32788,
    path: "M0 192.7C2.8 191.7 11.3 188.2 16.9 186.7C22.5 185.2 28.2 185.6 33.8 183.7C39.4 181.9 45 177.6 50.7 175.7C56.3 173.9 61.9 172.4 67.6 172.7C73.2 173.1 78.8 177.2 84.4 177.7C90.1 178.2 95.7 177.2 101.3 175.7C107 174.2 112.6 170.9 118.3 168.7C123.8 166.6 129.5 164.7 135.1 162.7C140.8 160.7 146.3 158.7 152 156.7C157.7 154.7 163.3 153.1 168.9 150.7C174.5 148.4 180.2 143.7 185.8 142.7C191.4 141.7 197 143.4 202.7 144.7C208.3 146.1 213.9 149.7 219.6 150.7C225.2 151.7 230.8 152.1 236.4 150.7C242.1 149.4 247.7 144.4 253.3 142.7C259 141.1 264.6 143.4 270.3 140.7C275.8 138.1 281.5 132.4 287.1 126.7C292.8 121.1 298.3 110.9 304 106.7C309.7 102.6 315.3 104.4 320.9 101.7C326.5 99.1 332.2 96.7 337.8 90.7C343.4 84.7 349 74.1 354.7 65.7C360.3 57.4 365.9 49.1 371.6 40.7C377.2 32.4 382.8 7.7 388.4 15.7C394.1 23.7 399.7 79.6 405.3 88.7C411 97.9 416.6 75.7 422.3 70.7C427.8 65.7 433.5 59.7 439.1 58.7C444.8 57.7 450.3 65.4 456 64.7C461.7 64.1 467.3 58.1 472.9 54.7C478.5 51.4 484.2 46.7 489.8 44.7C495.4 42.7 503.8 43.1 506.7 42.7",
    endY: 42.7,
    yLabels: ["2M", "1M", "0"],
    xLabels: ["27 Aug", "3 Sep", "10 Sep", "17 Sep", "24 Sep"],
  },
  "30d": {
    views: "21.6M",
    viewsMillions: 21.6,
    spent: "$32,788",
    spentAmount: 32788,
    path: "M0 190C36 184 72 178 108 168C144 158 180 154 216 140C252 126 288 118 324 98C360 78 396 62 432 52C468 42 490 36 506.7 30",
    endY: 30,
    yLabels: ["2M", "1M", "0"],
    xLabels: ["27 Aug", "3 Sep", "10 Sep", "17 Sep", "24 Sep"],
  },
  "90d": {
    views: "48.2M",
    viewsMillions: 48.2,
    spent: "$71,300",
    spentAmount: 71300,
    path: "M0 192C45 186 90 170 135 152C180 134 225 142 270 118C315 94 360 80 405 64C450 48 482 34 506.7 22",
    endY: 22,
    yLabels: ["4M", "2M", "0"],
    xLabels: ["Jul", "Aug", "10 Sep", "17 Sep", "24 Sep"],
  },
  all: {
    views: "64.8M",
    viewsMillions: 64.8,
    spent: "$96,420",
    spentAmount: 96420,
    path: "M0 195C60 185 110 172 170 148C230 124 285 104 345 78C405 52 455 34 506.7 16",
    endY: 16,
    yLabels: ["6M", "3M", "0"],
    xLabels: ["May", "Jun", "Jul", "Aug", "24 Sep"],
  },
};

const ANALYTICS_KPIS = [
  { label: "Views", value: "21.6M", change: "+138%", detail: "vs previous 30 days" },
  { label: "Spent", value: "$32,788", change: "+131%", detail: "vs previous 30 days" },
  { label: "Delivered CPM", value: "$1.51", change: "−3%", detail: "vs previous 30 days", negative: true },
  { label: "Posts", value: "839", change: "+104%", detail: "vs previous 30 days" },
  {
    label: "Spotify streams",
    value: "1.2 → 4.2M",
    change: "+2.1M",
    detail: "above expected",
    isSpotify: true,
  },
];

interface MultiSeriesSpec {
  key: string;
  label: string;
  value: string;
  total: number;
  stroke: string;
  dotBg: string;
  chipStyle: string;
  endY: number;
  dailyEndY: number;
  cumulativePath: string;
  dailyPath: string;
}

const MULTI_SERIES: MultiSeriesSpec[] = [
  {
    key: "views",
    label: "Views",
    value: "21.6M",
    total: 21600000,
    stroke: "#0055AA",
    dotBg: "bg-[#0055AA]",
    chipStyle: "bg-[#0055AA]/12 text-[#0055AA]",
    endY: 36.6,
    dailyEndY: 42,
    cumulativePath:
      "M43.3 226.7C48.1 226.5 62.3 226.2 71.8 225.9C81.3 225.6 90.8 225.2 100.3 224.8C109.8 224.3 119.3 223.8 128.9 223.2C138.4 222.6 147.9 222 157.4 221.2C166.9 220.5 176.4 219.7 185.9 218.8C195.4 218 204.9 217 214.4 216C223.9 215 233.4 214 242.9 212.8C252.4 211.7 261.9 210.4 271.4 209.2C280.9 207.9 290.4 206.5 299.9 205.1C309.4 203.7 318.9 202.2 328.4 200.6C337.9 199.1 347.4 197.4 356.9 195.7C366.4 194 375.9 192.3 385.4 190.4C394.9 188.6 404.4 186.7 413.9 184.7C423.4 182.7 432.9 180.7 442.4 178.6C451.9 176.5 461.4 174.3 470.9 172C480.4 169.8 489.9 167.4 499.4 165C508.9 162.7 518.4 160.2 527.9 157.7C537.4 155.1 546.9 152.5 556.4 149.9C565.9 147.2 575.4 144.4 584.9 141.6C594.4 138.8 603.9 136 613.4 133C623 130.1 632.5 127 642 124C651.5 120.9 661 117.7 670.5 114.5C680 111.3 689.5 108 699 104.6C708.5 101.2 718 97.8 727.5 94.3C737 90.8 746.5 87.2 756 83.6C765.5 80 775 76.2 784.5 72.5C794 68.7 803.5 64.8 813 60.9C822.5 57 832 53 841.5 49C851 44.9 865.2 38.6 870 36.6",
    dailyPath:
      "M43.3 210C125 204 195 190 280 176C365 162 440 166 520 128C600 90 675 96 745 68C800 46 845 52 870 42",
  },
  {
    key: "spent",
    label: "Spent",
    value: "$32,788",
    total: 32788,
    stroke: "#0E0E11",
    dotBg: "bg-[#0E0E11]",
    chipStyle: "bg-[#0E0E11]/10 text-[#0E0E11]",
    endY: 82.3,
    dailyEndY: 86,
    cumulativePath:
      "M43.3 226.7C48.1 226.6 62.3 226.3 71.8 226C81.3 225.8 90.8 225.4 100.3 225C109.8 224.7 119.3 224.2 128.9 223.7C138.4 223.2 147.9 222.6 157.4 222C166.9 221.4 176.4 220.7 185.9 220C195.4 219.2 204.9 218.5 214.4 217.6C223.9 216.8 233.4 215.9 242.9 215C252.4 214 261.9 213 271.4 212C280.9 210.9 290.4 209.9 299.9 208.7C309.4 207.6 318.9 206.4 328.4 205.1C337.9 203.9 347.4 202.6 356.9 201.2C366.4 199.9 375.9 198.5 385.4 197.1C394.9 195.6 404.4 194.1 413.9 192.6C423.4 191 432.9 189.4 442.4 187.8C451.9 186.2 461.4 184.5 470.9 182.8C480.4 181 489.9 179.2 499.4 177.4C508.9 175.6 518.4 173.7 527.9 171.8C537.4 169.8 546.9 167.9 556.4 165.8C565.9 163.8 575.4 161.8 584.9 159.6C594.4 157.5 603.9 155.4 613.4 153.2C623 151 632.5 148.7 642 146.4C651.5 144.1 661 141.7 670.5 139.4C680 137 689.5 134.5 699 132C708.5 129.5 718 127 727.5 124.4C737 121.9 746.5 119.2 756 116.6C765.5 113.9 775 111.2 784.5 108.4C794 105.7 803.5 102.9 813 100C822.5 97.1 832 94.3 841.5 91.3C851 88.4 865.2 83.8 870 82.3",
    dailyPath:
      "M43.3 214C135 210 215 198 305 186C395 174 475 162 560 142C645 122 735 110 815 96C845 90 860 88 870 86",
  },
  {
    key: "posts",
    label: "Posts",
    value: "839",
    total: 839,
    stroke: "#6366F1",
    dotBg: "bg-[#6366F1]",
    chipStyle: "bg-[#6366F1]/12 text-[#4F46E5]",
    endY: 105.7,
    dailyEndY: 108,
    cumulativePath:
      "M43.3 226.7C48.1 226.3 62.3 225.2 71.8 224.4C81.3 223.5 90.8 222.5 100.3 221.5C109.8 220.5 119.3 219.4 128.9 218.3C138.4 217.3 147.9 216.1 157.4 215C166.9 213.9 176.4 212.7 185.9 211.5C195.4 210.3 204.9 209.1 214.4 207.9C223.9 206.6 233.4 205.4 242.9 204.1C252.4 202.8 261.9 201.6 271.4 200.3C280.9 199 290.4 197.6 299.9 196.3C309.4 195 318.9 193.7 328.4 192.3C337.9 191 347.4 189.6 356.9 188.2C366.4 186.8 375.9 185.4 385.4 184C394.9 182.7 404.4 181.2 413.9 179.8C423.4 178.4 432.9 177 442.4 175.5C451.9 174.1 461.4 172.6 470.9 171.2C480.4 169.7 489.9 168.3 499.4 166.8C508.9 165.3 518.4 163.8 527.9 162.3C537.4 160.9 546.9 159.4 556.4 157.8C565.9 156.3 575.4 154.8 584.9 153.3C594.4 151.8 603.9 150.3 613.4 148.7C623 147.2 632.5 145.6 642 144.1C651.5 142.5 661 141 670.5 139.4C680 137.8 689.5 136.3 699 134.7C708.5 133.1 718 131.5 727.5 130C737 128.4 746.5 126.8 756 125.2C765.5 123.6 775 122 784.5 120.3C794 118.7 803.5 117.1 813 115.5C822.5 113.9 832 112.2 841.5 110.6C851 109 865.2 106.5 870 105.7",
    dailyPath:
      "M43.3 202C140 190 230 182 325 168C420 154 510 156 600 132C690 108 780 116 870 108",
  },
  {
    key: "likes",
    label: "Likes",
    value: "1.7M",
    total: 1700000,
    stroke: "#00A3FF",
    dotBg: "bg-[#00A3FF]",
    chipStyle: "bg-[#00A3FF]/12 text-[#0055AA]",
    endY: 63.9,
    dailyEndY: 68,
    cumulativePath:
      "M43.3 226.7C48.1 226.5 62.3 226.1 71.8 225.7C81.3 225.3 90.8 224.8 100.3 224.2C109.8 223.6 119.3 222.9 128.9 222.2C138.4 221.4 147.9 220.6 157.4 219.7C166.9 218.8 176.4 217.9 185.9 216.9C195.4 215.9 204.9 214.8 214.4 213.7C223.9 212.6 233.4 211.4 242.9 210.2C252.4 208.9 261.9 207.6 271.4 206.3C280.9 205 290.4 203.6 299.9 202.1C309.4 200.7 318.9 199.2 328.4 197.7C337.9 196.1 347.4 194.5 356.9 192.9C366.4 191.3 375.9 189.6 385.4 187.9C394.9 186.1 404.4 184.4 413.9 182.5C423.4 180.7 432.9 178.9 442.4 176.9C451.9 175 461.4 173.1 470.9 171.1C480.4 169.1 489.9 167.1 499.4 165C508.9 162.9 518.4 160.8 527.9 158.6C537.4 156.5 546.9 154.3 556.4 152C565.9 149.8 575.4 147.5 584.9 145.1C594.4 142.8 603.9 140.5 613.4 138C623 135.6 632.5 133.2 642 130.7C651.5 128.2 661 125.7 670.5 123.1C680 120.6 689.5 118 699 115.3C708.5 112.7 718 110 727.5 107.3C737 104.6 746.5 101.9 756 99.1C765.5 96.3 775 93.5 784.5 90.6C794 87.7 803.5 84.8 813 81.9C822.5 79 832 76 841.5 73C851 70 865.2 65.4 870 63.9",
    dailyPath:
      "M43.3 212C150 202 250 184 360 166C470 148 560 132 660 104C760 76 820 82 870 68",
  },
  {
    key: "comments",
    label: "Comments",
    value: "40K",
    total: 40000,
    stroke: "#0284C7",
    dotBg: "bg-[#0284C7]",
    chipStyle: "bg-[#0284C7]/12 text-[#0284C7]",
    endY: 182.7,
    dailyEndY: 182,
    cumulativePath:
      "M43.3 226.7C48.1 226.6 62.3 226.3 71.8 226C81.3 225.8 90.8 225.5 100.3 225.2C109.8 224.9 119.3 224.5 128.9 224.2C138.4 223.8 147.9 223.5 157.4 223.1C166.9 222.7 176.4 222.3 185.9 221.9C195.4 221.5 204.9 221.1 214.4 220.7C223.9 220.3 233.4 219.9 242.9 219.4C252.4 219 261.9 218.6 271.4 218.1C280.9 217.7 290.4 217.2 299.9 216.7C309.4 216.3 318.9 215.8 328.4 215.3C337.9 214.8 347.4 214.3 356.9 213.9C366.4 213.4 375.9 212.9 385.4 212.4C394.9 211.9 404.4 211.3 413.9 210.8C423.4 210.3 432.9 209.8 442.4 209.3C451.9 208.7 461.4 208.2 470.9 207.7C480.4 207.1 489.9 206.6 499.4 206C508.9 205.5 518.4 204.9 527.9 204.4C537.4 203.8 546.9 203.3 556.4 202.7C565.9 202.1 575.4 201.6 584.9 201C594.4 200.4 603.9 199.8 613.4 199.3C623 198.7 632.5 198.1 642 197.5C651.5 196.9 661 196.3 670.5 195.7C680 195.1 689.5 194.5 699 193.9C708.5 193.3 718 192.7 727.5 192.1C737 191.5 746.5 190.9 756 190.3C765.5 189.6 775 189 784.5 188.4C794 187.8 803.5 187.1 813 186.5C822.5 185.9 832 185.2 841.5 184.6C851 184 865.2 183 870 182.7",
    dailyPath: "M43.3 220C210 214 420 202 620 192C750 186 820 185 870 182",
  },
  {
    key: "shares",
    label: "Shares",
    value: "61K",
    total: 61000,
    stroke: "#007A45",
    dotBg: "bg-[#007A45]",
    chipStyle: "bg-[#007A45]/12 text-[#007A45]",
    endY: 160.7,
    dailyEndY: 160,
    cumulativePath:
      "M43.3 226.7C48.1 226.5 62.3 226.2 71.8 225.9C81.3 225.6 90.8 225.3 100.3 224.9C109.8 224.5 119.3 224 128.9 223.6C138.4 223.1 147.9 222.6 157.4 222.1C166.9 221.6 176.4 221.1 185.9 220.6C195.4 220 204.9 219.5 214.4 218.9C223.9 218.3 233.4 217.7 242.9 217.1C252.4 216.5 261.9 215.8 271.4 215.2C280.9 214.6 290.4 213.9 299.9 213.2C309.4 212.6 318.9 211.9 328.4 211.2C337.9 210.5 347.4 209.8 356.9 209C366.4 208.3 375.9 207.6 385.4 206.8C394.9 206.1 404.4 205.3 413.9 204.6C423.4 203.8 432.9 203 442.4 202.2C451.9 201.4 461.4 200.6 470.9 199.8C480.4 199 489.9 198.2 499.4 197.3C508.9 196.5 518.4 195.7 527.9 194.8C537.4 194 546.9 193.1 556.4 192.2C565.9 191.4 575.4 190.5 584.9 189.6C594.4 188.7 603.9 187.8 613.4 186.9C623 186 632.5 185.1 642 184.2C651.5 183.3 661 182.4 670.5 181.4C680 180.5 689.5 179.5 699 178.6C708.5 177.6 718 176.7 727.5 175.7C737 174.7 746.5 173.8 756 172.8C765.5 171.8 775 170.8 784.5 169.8C794 168.8 803.5 167.8 813 166.8C822.5 165.8 832 164.8 841.5 163.8C851 162.7 865.2 161.2 870 160.7",
    dailyPath: "M43.3 216C200 208 410 192 600 174C740 164 810 164 870 160",
  },
  {
    key: "saves",
    label: "Saves",
    value: "147K",
    total: 147000,
    stroke: "#0D9488",
    dotBg: "bg-[#0D9488]",
    chipStyle: "bg-[#0D9488]/12 text-[#0D9488]",
    endY: 134.3,
    dailyEndY: 136,
    cumulativePath:
      "M43.3 226.7C48.1 226.5 62.3 226.2 71.8 225.9C81.3 225.5 90.8 225.1 100.3 224.6C109.8 224.2 119.3 223.6 128.9 223.1C138.4 222.5 147.9 221.9 157.4 221.3C166.9 220.7 176.4 220 185.9 219.3C195.4 218.6 204.9 217.9 214.4 217.1C223.9 216.4 233.4 215.6 242.9 214.8C252.4 214 261.9 213.2 271.4 212.3C280.9 211.5 290.4 210.6 299.9 209.7C309.4 208.8 318.9 207.8 328.4 206.9C337.9 206 347.4 205 356.9 204C366.4 203 375.9 202 385.4 201C394.9 200 404.4 198.9 413.9 197.8C423.4 196.8 432.9 195.7 442.4 194.6C451.9 193.5 461.4 192.4 470.9 191.2C480.4 190.1 489.9 188.9 499.4 187.8C508.9 186.6 518.4 185.4 527.9 184.2C537.4 183 546.9 181.7 556.4 180.5C565.9 179.3 575.4 178 584.9 176.7C594.4 175.5 603.9 174.2 613.4 172.9C623 171.6 632.5 170.3 642 168.9C651.5 167.6 661 166.3 670.5 164.9C680 163.5 689.5 162.2 699 160.8C708.5 159.4 718 158 727.5 156.5C737 155.1 746.5 153.7 756 152.3C765.5 150.8 775 149.3 784.5 147.9C794 146.4 803.5 144.9 813 143.4C822.5 141.9 832 140.4 841.5 138.9C851 137.4 865.2 135 870 134.3",
    dailyPath: "M43.3 215C210 202 415 178 605 154C740 140 810 142 870 136",
  },
  {
    key: "engagement",
    label: "Engagement",
    value: "9.0%",
    total: 0.09,
    stroke: "#003E80",
    dotBg: "bg-[#003E80]",
    chipStyle: "bg-[#003E80]/12 text-[#003E80]",
    endY: 200.3,
    dailyEndY: 200,
    cumulativePath:
      "M43.3 226.7C48.1 226.5 62.3 226.1 71.8 225.8C81.3 225.5 90.8 225.1 100.3 224.8C109.8 224.5 119.3 224.2 128.9 223.9C138.4 223.6 147.9 223.3 157.4 223C166.9 222.7 176.4 222.4 185.9 222.1C195.4 221.8 204.9 221.5 214.4 221.2C223.9 220.9 233.4 220.6 242.9 220.3C252.4 220 261.9 219.7 271.4 219.4C280.9 219.1 290.4 218.8 299.9 218.5C309.4 218.2 318.9 217.9 328.4 217.6C337.9 217.3 347.4 217 356.9 216.7C366.4 216.3 375.9 216 385.4 215.7C394.9 215.4 404.4 215.1 413.9 214.8C423.4 214.5 432.9 214.2 442.4 213.9C451.9 213.6 461.4 213.3 470.9 213C480.4 212.7 489.9 212.4 499.4 212.1C508.9 211.8 518.4 211.5 527.9 211.2C537.4 210.9 546.9 210.6 556.4 210.3C565.9 210 575.4 209.7 584.9 209.4C594.4 209.1 603.9 208.8 613.4 208.5C623 208.2 632.5 207.9 642 207.5C651.5 207.2 661 206.9 670.5 206.6C680 206.3 689.5 206 699 205.7C708.5 205.4 718 205.1 727.5 204.8C737 204.5 746.5 204.2 756 203.9C765.5 203.6 775 203.3 784.5 203C794 202.7 803.5 202.4 813 202.1C822.5 201.8 832 201.5 841.5 201.2C851 200.9 865.2 200.4 870 200.3",
    dailyPath: "M43.3 221C220 218 440 210 640 204C760 201 820 201 870 200",
  },
];

const START_DATE_UTC = Date.UTC(2026, 7, 26);
const HOVER_POINTS = 30;
const HOVER_DATES = Array.from({ length: HOVER_POINTS }, (_, idx) => {
  const d = new Date(START_DATE_UTC + idx * 86400000);
  const mon = d.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" });
  return `${d.getUTCDate()} ${mon}`;
});

const TAB_CONFIG: {
  id: DashboardTab;
  label: string;
  screen: DashboardScreen;
}[] = [
  { id: "launch", label: "Launch", screen: "dashboard" },
  { id: "track", label: "Track", screen: "campaigns" },
  { id: "verify", label: "Verify", screen: "analytics" },
];

const SCREEN_TITLES: Record<DashboardScreen, string> = {
  dashboard: "Dashboard",
  campaigns: "Campaigns",
  analytics: "Analytics",
};

function renderPlatformIcon(platform: CampaignEntry["platforms"][number], size = "size-4") {
  switch (platform) {
    case "tiktok":
      return <TikTokIcon key={platform} className={`${size} shrink-0 text-text-subtle`} />;
    case "instagram":
      return <InstagramIcon key={platform} className={`${size} shrink-0 text-text-subtle`} />;
    case "youtube":
      return <YouTubeIcon key={platform} className={`${size} shrink-0 text-text-subtle`} />;
    case "x":
      return <XSocialIcon key={platform} className={`${size} shrink-0 text-text-subtle`} />;
  }
}

function CampaignThumb({
  campaign,
  sizeClass = "size-14",
}: {
  campaign: CampaignEntry;
  sizeClass?: string;
}) {
  if (campaign.isBrandLogo) {
    return (
      <span
        className={`bg-[#003E80] flex shrink-0 items-center justify-center rounded-sm ${sizeClass}`}
      >
        <TesseractIcon className="size-8" />
      </span>
    );
  }
  return (
    <img
      src={campaign.cover}
      alt=""
      width={56}
      height={56}
      className={`shrink-0 rounded-sm object-cover ${sizeClass}`}
    />
  );
}

function AnimatedMetricValue({
  target,
  format,
  shouldAnimate,
  replaySeed = 0,
  fromZeroOnReplay = true,
  durationMs = 820,
}: {
  target: number;
  format: (val: number) => string;
  shouldAnimate: boolean;
  replaySeed?: number;
  fromZeroOnReplay?: boolean;
  durationMs?: number;
}) {
  const [display, setDisplay] = useState(target);
  const currentRef = useRef(target);
  const prevReplayRef = useRef<number | null>(null);

  useEffect(() => {
    if (!shouldAnimate) {
      currentRef.current = target;
      return;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      currentRef.current = target;
      const raf = requestAnimationFrame(() => setDisplay(target));
      return () => cancelAnimationFrame(raf);
    }

    const isNewReplay = prevReplayRef.current !== replaySeed;
    prevReplayRef.current = replaySeed;
    const from = isNewReplay && fromZeroOnReplay ? 0 : currentRef.current;

    if (Math.abs(from - target) < 0.0001) {
      currentRef.current = target;
      const raf = requestAnimationFrame(() => setDisplay(target));
      return () => cancelAnimationFrame(raf);
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = from + (target - from) * eased;
      currentRef.current = val;
      setDisplay(val);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        currentRef.current = target;
        setDisplay(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, shouldAnimate, replaySeed, fromZeroOnReplay, durationMs]);

  return <>{format(shouldAnimate ? display : target)}</>;
}

function OverviewViewsChart({
  timeframe,
  variant = "desktop",
  shouldAnimate = true,
  replaySeed = 0,
}: {
  timeframe: Timeframe;
  variant?: "desktop" | "mobile";
  shouldAnimate?: boolean;
  replaySeed?: number;
}) {
  const gradId = useId();
  const data = TIMEFRAME_DATA[timeframe];
  const isDesktop = variant === "desktop";
  const animKey = `${variant}-${timeframe}-${replaySeed}`;

  return (
    <div
      role="img"
      aria-label="Verified views over the selected range"
      className={`gap-md grid w-full grid-rows-[1fr_auto] ${
        isDesktop ? "h-[264px] grid-cols-[1fr_auto]" : "h-[170px]"
      }`}
    >
      <div className="relative min-h-0">
        <span aria-hidden="true" className="bg-interface-outline-default absolute inset-x-0 top-0 h-px opacity-75" />
        <span aria-hidden="true" className="bg-interface-outline-default absolute inset-x-0 top-1/2 h-px opacity-75" />
        <span aria-hidden="true" className="bg-interface-outline-default absolute inset-x-0 top-full h-px opacity-75" />

        {shouldAnimate ? (
          <div key={animKey} className="animate-chart-clip-reveal absolute inset-0">
            <svg
              aria-hidden="true"
              viewBox="0 0 506.7 200"
              preserveAspectRatio="none"
              className="size-full overflow-visible"
            >
              <defs>
                <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#00A3FF" stopOpacity="0.24" />
                  <stop offset="1" stopColor="#00A3FF" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={`${data.path}L506.7 200L0 200Z`} fill={`url(#${gradId})`} />
              <path
                d={data.path}
                vectorEffect="non-scaling-stroke"
                strokeWidth={isDesktop ? 2.5 : 2}
                strokeLinecap="round"
                className="animate-chart-draw fill-none stroke-[#0055AA]"
              />
            </svg>
          </div>
        ) : null}

        <span
          key={`dot-${animKey}`}
          aria-hidden="true"
          className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full ${
            isDesktop ? "size-[18px] bg-[#00A3FF]/20" : ""
          } ${shouldAnimate ? "animate-chart-dot-pop" : "opacity-0"}`}
          style={{
            left: "100%",
            top: `${(data.endY / 200) * 100}%`,
            animationDelay: "740ms",
          }}
        >
          <span className="size-2 rounded-full bg-[#0055AA]" />
        </span>
      </div>

      {isDesktop && (
        <div aria-hidden="true" className="relative w-6">
          {data.yLabels.map((lbl, idx) => (
            <span
              key={lbl}
              className="text-text-subtle text-copy-caption absolute left-0 -translate-y-1/2 whitespace-nowrap"
              style={{ top: `${(idx / (data.yLabels.length - 1)) * 100}%` }}
            >
              {lbl}
            </span>
          ))}
        </div>
      )}

      <div aria-hidden="true" className="flex justify-between">
        {(isDesktop ? data.xLabels : ["27 Aug", "10 Sep", "24 Sep"]).map((lbl) => (
          <span key={lbl} className="text-text-subtle text-copy-caption whitespace-nowrap">
            {lbl}
          </span>
        ))}
      </div>
    </div>
  );
}

function MultiSeriesPerformanceChart({
  splitMode,
  variant = "desktop",
  shouldAnimate = true,
  replaySeed = 0,
}: {
  splitMode: SplitMode;
  variant?: "desktop" | "mobile";
  shouldAnimate?: boolean;
  replaySeed?: number;
}) {
  const [visibleKeys, setVisibleKeys] = useState<string[]>(() =>
    MULTI_SERIES.map((s) => s.key)
  );
  const [hoveredKey, setHoveredKey] = useState<string | undefined>(undefined);
  const [hoverIdx, setHoverIdx] = useState<number | undefined>(undefined);

  const isDesktop = variant === "desktop";
  const isolatedKey = hoveredKey && visibleKeys.includes(hoveredKey) ? hoveredKey : undefined;
  const chartKey = `${variant}-${splitMode}-${replaySeed}`;

  const toggleMetric = (key: string) => {
    setVisibleKeys((prev) =>
      prev.includes(key) ? (prev.length > 1 ? prev.filter((k) => k !== key) : prev) : [...prev, key]
    );
  };

  const lineOpacity = (key: string) => {
    if (!visibleKeys.includes(key)) return "opacity-0";
    if (isolatedKey && isolatedKey !== key) return "opacity-15";
    return "opacity-100";
  };

  const activeHoverPct = hoverIdx === undefined ? 0 : (hoverIdx / (HOVER_POINTS - 1)) * 100;
  const visibleSeries = MULTI_SERIES.filter((s) => visibleKeys.includes(s.key));

  const formatHoverVal = (spec: MultiSeriesSpec, stepIdx: number) => {
    const ratio = (stepIdx + 1) / HOVER_POINTS;
    const raw =
      splitMode === "cumulative"
        ? spec.total * Math.pow(ratio, 1.35)
        : spec.total * (0.04 + 0.06 * Math.sin(stepIdx * 0.45 + 0.7) * 0.5 + ratio * 0.03);
    if (spec.key === "engagement") return `${(spec.total * 100).toFixed(1)}%`;
    if (spec.key === "spent") return `$${Math.round(raw).toLocaleString("en-US")}`;
    if (raw >= 1000000) return `${(raw / 1000000).toFixed(1).replace(/\.0$/, "")}M`;
    if (raw >= 1000) return `${Math.round(raw / 1000)}K`;
    return String(Math.round(raw));
  };

  return (
    <div className="flex flex-col gap-5">
      <div
        role="img"
        aria-label="Views, spend, posts and engagement over the last 30 days"
        className={`gap-x-ml gap-y-md grid w-full grid-rows-[1fr_auto] ${
          isDesktop ? "h-[308px] grid-cols-[auto_1fr_auto]" : "h-[146px] grid-cols-[auto_1fr]"
        }`}
      >
        <div aria-hidden="true" className={`relative ${isDesktop ? "w-10" : "w-2"}`}>
          {(isDesktop ? ["25M", "12.5M", "0"] : ["", "", "0"]).map((lbl, idx) =>
            lbl ? (
              <span
                key={lbl}
                className="text-text-subtle text-copy-caption absolute right-0 -translate-y-1/2 whitespace-nowrap"
                style={{ top: `${(idx / 2) * 100}%` }}
              >
                {lbl}
              </span>
            ) : null
          )}
        </div>

        <div
          className="relative min-h-0"
          onPointerMove={
            isDesktop
              ? (e) => {
                  if (e.pointerType !== "mouse") return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  const idx = Math.min(
                    HOVER_POINTS - 1,
                    Math.max(0, Math.round(((e.clientX - rect.left) / rect.width) * (HOVER_POINTS - 1)))
                  );
                  setHoverIdx(idx);
                }
              : undefined
          }
          onPointerLeave={() => setHoverIdx(undefined)}
        >
          <span aria-hidden="true" className="bg-interface-outline-default absolute inset-x-0 top-0 h-px opacity-75" />
          <span aria-hidden="true" className="bg-interface-outline-default absolute inset-x-0 top-1/2 h-px opacity-75" />
          <span aria-hidden="true" className="bg-interface-outline-default absolute inset-x-0 top-full h-px opacity-75" />

          {shouldAnimate ? (
            <div key={chartKey} className="animate-chart-clip-reveal absolute inset-0">
              <svg
                aria-hidden="true"
                viewBox="43.3 6.7 826.7 220"
                preserveAspectRatio="none"
                className="size-full overflow-visible"
              >
                {[...MULTI_SERIES].reverse().map((spec, idx) => (
                  <path
                    key={`${spec.key}-${splitMode}`}
                    d={splitMode === "cumulative" ? spec.cumulativePath : spec.dailyPath}
                    vectorEffect="non-scaling-stroke"
                    stroke={spec.stroke}
                    strokeWidth={spec.key === "views" ? 2.5 : 2}
                    strokeLinecap="round"
                    style={{ animationDelay: `${idx * 35}ms` }}
                    className={`animate-chart-draw fill-none transition-opacity duration-150 ${lineOpacity(
                      spec.key
                    )}`}
                  />
                ))}
              </svg>
            </div>
          ) : null}

          {MULTI_SERIES.map((spec, idx) => {
            const dotY = splitMode === "cumulative" ? spec.endY : spec.dailyEndY;
            return (
              <span
                key={`${spec.key}-${chartKey}`}
                aria-hidden="true"
                className={`border-interface-surface-default border absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-[opacity,top] duration-200 ${
                  spec.key === "views" ? "size-2.5" : "size-2"
                } ${spec.dotBg} ${shouldAnimate ? "animate-chart-dot-pop" : "opacity-0"} ${lineOpacity(
                  spec.key
                )}`}
                style={{
                  left: "100%",
                  top: `${((dotY - 6.7) / 220) * 100}%`,
                  animationDelay: `${660 + idx * 35}ms`,
                }}
              />
            );
          })}

          {isDesktop && hoverIdx !== undefined && (
            <div aria-hidden="true" className="pointer-events-none">
              <svg
                className="absolute inset-y-0 h-full w-px overflow-visible"
                style={{ left: `${activeHoverPct}%` }}
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="100%"
                  strokeWidth={1}
                  strokeDasharray="3 3"
                  className="stroke-text-default"
                />
              </svg>
              <div
                className={`bg-interface-surface-raised border-interface-outline-default shadow-[0_10px_28px_rgba(7,9,13,0.16)] p-ml gap-md absolute bottom-2 z-10 flex flex-col whitespace-nowrap rounded-sm border ${
                  hoverIdx < 10 ? "ml-3" : "mr-3"
                }`}
                style={hoverIdx < 10 ? { left: `${activeHoverPct}%` } : { right: `${100 - activeHoverPct}%` }}
              >
                <span className="text-text-default text-copy-caption font-semibold">
                  {HOVER_DATES[hoverIdx]}
                </span>
                {visibleSeries.slice(0, 4).map((spec) => (
                  <span key={spec.key} className="gap-md flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <span className={`size-2 rounded-full ${spec.dotBg}`} />
                      <span className="text-text-subtle text-copy-caption">{spec.label}</span>
                    </span>
                    <span className="text-text-default text-copy-caption font-semibold tabular-nums">
                      {formatHoverVal(spec, hoverIdx)}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {isDesktop && (
          <div aria-hidden="true" className="relative w-10">
            {["$50K", "$25K", "$0"].map((lbl, idx) => (
              <span
                key={lbl}
                className="text-text-subtle text-copy-caption absolute left-0 -translate-y-1/2 whitespace-nowrap"
                style={{ top: `${(idx / 2) * 100}%` }}
              >
                {lbl}
              </span>
            ))}
          </div>
        )}

        <div className="col-start-2 flex justify-between">
          {(isDesktop
            ? ["26 Aug", "1 Sep", "7 Sep", "12 Sep", "18 Sep", "24 Sep"]
            : ["26 Aug", "12 Sep", "24 Sep"]
          ).map((lbl) => (
            <span key={lbl} className="text-text-subtle text-copy-caption whitespace-nowrap">
              {lbl}
            </span>
          ))}
        </div>
      </div>

      <span aria-hidden="true" className="bg-interface-outline-default h-px w-full shrink-0" />

      <ul
        aria-label="Metrics"
        className="gap-x-sm gap-y-md flex flex-wrap"
        onPointerLeave={() => setHoveredKey(undefined)}
      >
        {MULTI_SERIES.map((spec) => {
          const isOn = visibleKeys.includes(spec.key);
          return (
            <li key={spec.key}>
              <button
                type="button"
                aria-pressed={isOn}
                onClick={() => toggleMetric(spec.key)}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setHoveredKey(spec.key);
                }}
                onFocus={(e) => {
                  if (e.currentTarget.matches(":focus-visible")) setHoveredKey(spec.key);
                }}
                onBlur={() => setHoveredKey((prev) => (prev === spec.key ? undefined : prev))}
                className={`gap-s px-md py-xs text-copy-body-sm-regular flex cursor-pointer items-center rounded-full border transition-colors ${
                  isOn
                    ? `border-transparent ${spec.chipStyle}`
                    : "border-interface-outline-default text-text-subtle bg-transparent"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`size-1.5 rounded-full ${isOn ? "bg-current" : "bg-text-ghost"}`}
                />
                {spec.label} · {spec.value}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function DashboardPreview({
  onOpenModal: _onOpenModal,
}: {
  onOpenModal?: (modal: ActiveModalType) => void;
}) {
  const instanceId = useId();
  const [activeTab, setActiveTab] = useState<DashboardTab>("launch");
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [cycleSeed, setCycleSeed] = useState(0);
  const [inView, setInView] = useState(false);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [isPausedByFocus, setIsPausedByFocus] = useState(false);

  const [launchEnterSeed, setLaunchEnterSeed] = useState(0);
  const [trackEnterSeed, setTrackEnterSeed] = useState(0);
  const [verifyEnterSeed, setVerifyEnterSeed] = useState(0);

  const [timeframe, setTimeframe] = useState<Timeframe>("7d");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("live");
  const [search, setSearch] = useState("");
  const [splitMode, setSplitMode] = useState<SplitMode>("cumulative");

  const sectionRef = useRef<HTMLDivElement>(null);
  const underlineFillRef = useRef<HTMLSpanElement>(null);
  const underlineAnimRef = useRef<Animation | null>(null);
  const frameOuterRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const inViewRef = useRef(false);
  const isPausedRef = useRef(false);
  const [scale, setScale] = useState(1200 / 1440);

  useLayoutEffect(() => {
    inViewRef.current = inView;
    isPausedRef.current = isPausedByFocus;
  }, [inView, isPausedByFocus]);

  const activeIdx = Math.max(
    TAB_CONFIG.findIndex((t) => t.id === activeTab),
    0
  );
  const activeScreen = TAB_CONFIG[activeIdx].screen;

  const filteredCampaigns = useMemo(() => {
    return CAMPAIGNS.filter((c) => {
      const matchStatus = statusFilter === "all" || c.status === statusFilter;
      const matchSearch = c.name.toLowerCase().includes(search.trim().toLowerCase());
      return matchStatus && matchSearch;
    });
  }, [statusFilter, search]);

  const selectTab = (tab: DashboardTab) => {
    setActiveTab(tab);
    setCycleSeed((n) => n + 1);
  };

  useLayoutEffect(() => {
    const outer = frameOuterRef.current;
    if (!outer) return;
    const ro = new ResizeObserver(([entry]) => {
      if (entry) setScale(entry.contentRect.width / 1440);
    });
    ro.observe(outer);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    Array.from(vp.children).forEach((child) => {
      if (child instanceof HTMLElement && !child.hasAttribute("inert")) {
        child.scrollTop = 0;
      }
    });
  }, [activeScreen]);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = Boolean(entry?.isIntersecting);
        setInView(visible);
        if (visible) setHasEnteredView(true);
      },
      { threshold: 0.14, rootMargin: "0px 0px -24px 0px" }
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEnteredView) return;
    const raf = requestAnimationFrame(() => {
      if (activeScreen === "dashboard") {
        setLaunchEnterSeed((n) => n + 1);
        return;
      }
      if (activeScreen === "campaigns") {
        setTrackEnterSeed((n) => n + 1);
        return;
      }
      setVerifyEnterSeed((n) => n + 1);
    });
    return () => cancelAnimationFrame(raf);
  }, [activeScreen, hasEnteredView]);

  useLayoutEffect(() => {
    const el = underlineFillRef.current;
    if (!el || !autoAdvance) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      el.style.width = "33.3333%";
      return;
    }

    const anim = el.animate([{ width: "0%" }, { width: "33.3333%" }], {
      duration: 4500,
      easing: "linear",
      fill: "forwards",
    });
    underlineAnimRef.current = anim;
    if (!inViewRef.current || isPausedRef.current) anim.pause();
    anim.onfinish = () => {
      setActiveTab((prev) => {
        const curIdx = TAB_CONFIG.findIndex((t) => t.id === prev);
        return TAB_CONFIG[(curIdx + 1) % TAB_CONFIG.length]?.id ?? "launch";
      });
    };

    return () => {
      anim.onfinish = null;
      anim.cancel();
      underlineAnimRef.current = null;
    };
  }, [activeIdx, autoAdvance, cycleSeed]);

  useEffect(() => {
    const anim = underlineAnimRef.current;
    if (!anim || anim.playState === "finished") return;
    if (!inView || isPausedByFocus) anim.pause();
    else anim.play();
  }, [inView, isPausedByFocus, activeIdx, autoAdvance, cycleSeed]);

  const activeTimeData = TIMEFRAME_DATA[timeframe];
  const pauseHandlers = {
    onPointerEnter: () => setIsPausedByFocus(true),
    onPointerLeave: () => setIsPausedByFocus(false),
    onFocus: (e: React.FocusEvent) => {
      if (e.target.matches(":focus-visible")) setIsPausedByFocus(true);
    },
    onBlur: (e: React.FocusEvent) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setIsPausedByFocus(false);
    },
  };

  const tabPositions = ["left-0", "left-1/3", "left-2/3"];

  return (
    <section className="px-xl md:px-lg py-5xl md:py-7xl flex justify-center overflow-x-clip">
      <div className="gap-2xl md:gap-7xl flex w-full max-w-[1200px] flex-col items-center md:my-[28px]">
        <ScrollReveal>
          <header className="gap-ml md:gap-2xl flex max-w-[809px] flex-col items-center text-center">
            <h2 className="text-text-default font-bold text-[32px] leading-[1.3] tracking-[-0.03em] md:text-[48px]">
              Launch and manage your campaigns
            </h2>
            <p className="text-text-subtle text-copy-body-regular md:text-[20px] md:leading-[30px] md:font-medium">
              One dashboard for every campaign: budget, views and creators, verified and live.
            </p>
          </header>
        </ScrollReveal>

        <div ref={sectionRef} className="gap-2xl md:gap-4xl flex w-full flex-col items-center">
          {/* Launch / Track / Verify Segmented Tabs */}
          <ScrollReveal delayMs={90}>
            <div className="relative z-20 flex max-w-full flex-col items-center">
              <div
                role="tablist"
                aria-label="Dashboard showcase tabs"
                className="flex w-[300px] max-w-full md:w-[390px]"
              >
                {TAB_CONFIG.map((tab) => {
                  const selected = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      id={`${instanceId}-${tab.id}-tab`}
                      aria-selected={selected}
                      aria-controls={`${instanceId}-panel`}
                      onClick={() => {
                        setAutoAdvance(true);
                        selectTab(tab.id);
                      }}
                      className={`pt-md flex-1 cursor-pointer text-center transition-colors focus-visible:outline-2 focus-visible:outline-[#00A3FF] focus-visible:outline-offset-4 ${
                        selected
                          ? "text-text-default text-copy-body-strong"
                          : "text-text-subtle text-copy-body-regular hover:text-text-default"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <span
                aria-hidden="true"
                className="bg-interface-outline-default mt-md relative h-[3px] w-[333px] max-w-full overflow-hidden rounded-full md:w-[390px]"
              >
                <span
                  ref={underlineFillRef}
                  className={`bg-[#0055AA] absolute inset-y-0 w-1/3 rounded-full ${tabPositions[activeIdx]}`}
                />
              </span>
            </div>
          </ScrollReveal>

          {/* Desktop & Tablet Scaled 1440x827 Dashboard Panel */}
          <ScrollReveal delayMs={180} className="w-full">
            <div
              role="tabpanel"
              id={`${instanceId}-panel`}
              aria-labelledby={`${instanceId}-${activeTab}-tab`}
              className="w-full"
            >
            <div className="hidden md:block" {...pauseHandlers}>
              <div
                ref={frameOuterRef}
                className="border-interface-outline-default aspect-[1440/827] relative w-full overflow-hidden rounded-xl border-[1px] shadow-[0_2px_2px_rgba(7,9,13,0.06),0_14px_60px_rgba(0,163,255,0.08)]"
              >
                <div
                  className="bg-interface-surface-canvas gap-lg pl-lg absolute left-0 top-0 flex origin-top-left"
                  style={{
                    width: 1440,
                    height: 827,
                    transform: `scale(${scale})`,
                  }}
                >
                  {/* Brand Sidebar */}
                  <div className="py-lg h-full shrink-0">
                    <aside
                      aria-label="Brand panel preview"
                      className="bg-interface-surface-default border-interface-outline-default flex h-full w-[256px] flex-col justify-between rounded-lg border-[1px] p-4"
                    >
                      <div className="flex flex-col gap-5">
                        <div className="px-2 pt-1">
                          <TesseractWordmark />
                        </div>

                        <div className="bg-interface-surface-default border-interface-outline-default flex w-full select-none items-center justify-between gap-2.5 rounded-sm border px-3 py-2 text-left">
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span className="bg-gradient-to-br from-[#00A3FF] to-[#0055AA] flex size-8 shrink-0 items-center justify-center rounded-xs text-xs font-bold text-white">
                              H
                            </span>
                            <div className="min-w-0">
                              <p className="text-copy-body-sm-strong text-text-default truncate">
                                Halcyon Studios
                              </p>
                              <p className="text-[11px] text-text-subtle">Brand · Admin</p>
                            </div>
                          </div>
                          <ChevronDown className="size-4 shrink-0 text-text-subtle" />
                        </div>

                        <nav className="flex flex-col gap-1" aria-label="Dashboard navigation">
                          {[
                            {
                              id: "dashboard" as DashboardScreen,
                              tab: "launch" as DashboardTab,
                              label: "Dashboard",
                              icon: Home,
                            },
                            {
                              id: "campaigns" as DashboardScreen,
                              tab: "track" as DashboardTab,
                              label: "Campaigns",
                              icon: Megaphone,
                            },
                            {
                              id: "analytics" as DashboardScreen,
                              tab: "verify" as DashboardTab,
                              label: "Analytics",
                              icon: BarChart3,
                            },
                          ].map((navItem) => {
                            const Icon = navItem.icon;
                            const isCurrent = activeScreen === navItem.id;
                            return (
                              <button
                                key={navItem.id}
                                type="button"
                                aria-current={isCurrent ? "page" : undefined}
                                onClick={() => selectTab(navItem.tab)}
                                className={`flex w-full cursor-pointer items-center gap-3 rounded-xs px-3 py-2 text-left text-[14px] font-medium transition-colors ${
                                  isCurrent
                                    ? "bg-interface-surface-canvas text-text-default border-interface-outline-default border font-semibold"
                                    : "text-text-subtle hover:bg-interface-surface-highlighted hover:text-text-default border border-transparent"
                                }`}
                              >
                                <Icon className={`size-4 ${isCurrent ? "text-[#0055AA]" : ""}`} />
                                {navItem.label}
                              </button>
                            );
                          })}

                          {[
                            {
                              label: "Balance",
                              icon: Wallet,
                            },
                            {
                              label: "Boost codes",
                              icon: Zap,
                            },
                          ].map((utility) => {
                            const Icon = utility.icon;
                            return (
                              <div
                                key={utility.label}
                                className="text-text-subtle flex w-full select-none items-center gap-3 rounded-xs border border-transparent px-3 py-2 text-left text-[14px] font-medium"
                              >
                                <Icon className="size-4" />
                                {utility.label}
                              </div>
                            );
                          })}
                        </nav>
                      </div>

                      <div className="flex flex-col gap-2">
                        <span className="px-3 text-[11px] font-medium text-text-ghost">
                          Demo preview mode
                        </span>
                        <div className="text-text-subtle flex w-full select-none items-center gap-3 rounded-xs border border-transparent px-3 py-2 text-left text-[14px] font-medium">
                          <Settings className="size-4" />
                          Settings
                        </div>
                      </div>
                    </aside>
                  </div>

                  {/* Main Panel */}
                  <div className="flex min-w-0 flex-1 flex-col">
                    {/* Top Bar Header */}
                    <div className="flex items-center gap-3 pr-6 pt-5 pb-3">
                      <p className="text-text-subtle text-[18px] font-medium me-auto">
                        {SCREEN_TITLES[activeScreen]}
                      </p>

                      <div className="bg-[#0055AA] inline-flex select-none items-center gap-2 rounded-sm px-4 py-2 text-[14px] font-semibold text-white">
                        <Plus className="size-4" />
                        New Campaign
                      </div>

                      <div className="bg-interface-surface-default border-interface-outline-default inline-flex select-none items-center gap-2 rounded-sm border px-4 py-2 text-[14px] font-medium text-text-default tabular-nums">
                        <Wallet className="size-4 text-text-subtle" />
                        $4,260.00
                      </div>

                      <div className="text-text-default inline-flex select-none items-center gap-1.5 rounded-sm px-3 py-2 text-[14px] font-medium">
                        <HelpCircle className="size-4 text-text-subtle" />
                        Support
                      </div>
                    </div>

                    {/* Screen Viewport (persistent cross-transition grid layers matching CLIPSTER rise motion) */}
                    <div ref={viewportRef} className="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)] overflow-hidden">
                      {/* LAUNCH -> Dashboard Screen */}
                      <div
                        inert={activeScreen !== "dashboard"}
                        className={`dash-screen-layer pr-lg py-lg overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
                          activeScreen === "dashboard"
                            ? "dash-screen-active"
                            : "dash-screen-inactive"
                        }`}
                      >
                        <div className="gap-lg flex flex-col">
                          {/* Performance Overview + Interactive Chart Card */}
                          <div className="bg-interface-surface-default border-interface-outline-default min-h-[380px] flex gap-lg rounded-lg border p-2xl">
                            <div className="w-[340px] flex shrink-0 flex-col justify-between">
                              <p className="text-text-default text-[36px] font-bold leading-[1.2] tracking-[-0.03em]">
                                <span className="text-[#007A45] tabular-nums">
                                  <AnimatedMetricValue
                                    target={17}
                                    format={(n) => `${Math.round(n)}%`}
                                    shouldAnimate={hasEnteredView}
                                    replaySeed={launchEnterSeed}
                                    durationMs={700}
                                  />
                                </span>{" "}
                                more views than you paid for
                              </p>

                              <div className="gap-2xl flex flex-col">
                                <div className="gap-lg flex flex-col">
                                  <div className="bg-interface-surface-default border-interface-outline-default px-lg py-ml flex items-center justify-between rounded-sm border">
                                    <span className="text-text-subtle text-copy-body-sm-strong">
                                      Verified views
                                    </span>
                                    <span className="text-text-default text-[24px] font-medium leading-[32px] tabular-nums">
                                      <AnimatedMetricValue
                                        target={activeTimeData.viewsMillions}
                                        format={(n) => `${n.toFixed(1)}M`}
                                        shouldAnimate={hasEnteredView}
                                        replaySeed={launchEnterSeed}
                                        fromZeroOnReplay
                                      />
                                    </span>
                                  </div>
                                  <div className="bg-interface-surface-default border-interface-outline-default px-lg py-ml flex items-center justify-between rounded-sm border">
                                    <span className="text-text-subtle text-copy-body-sm-strong">
                                      Spent
                                    </span>
                                    <span className="text-text-default text-[24px] font-medium leading-[32px] tabular-nums">
                                      <AnimatedMetricValue
                                        target={activeTimeData.spentAmount}
                                        format={(n) => `$${Math.round(n).toLocaleString("en-US")}`}
                                        shouldAnimate={hasEnteredView}
                                        replaySeed={launchEnterSeed}
                                        fromZeroOnReplay
                                      />
                                    </span>
                                  </div>
                                </div>

                                <div className="text-text-default inline-flex select-none items-center gap-1.5 self-start text-[15px] font-semibold">
                                  View analytics
                                  <ChevronRight className="size-4" />
                                </div>
                              </div>
                            </div>

                            <div className="gap-2xl flex min-w-0 flex-1 flex-col items-end">
                              <div
                                role="group"
                                aria-label="Period"
                                className="bg-interface-surface-canvas border-interface-outline-default inline-flex gap-1 rounded-sm border p-1"
                              >
                                {(["7d", "30d", "90d", "all"] as const).map((tf) => {
                                  const isActive = timeframe === tf;
                                  const lbl = tf === "all" ? "All time" : tf.toUpperCase();
                                  return (
                                    <button
                                      key={tf}
                                      type="button"
                                      aria-pressed={isActive}
                                      onClick={() => setTimeframe(tf)}
                                      className={`cursor-pointer rounded-xs px-3 py-1 text-[13px] font-medium transition-colors ${
                                        isActive
                                          ? "bg-interface-surface-default text-text-default shadow-xs"
                                          : "text-text-subtle hover:text-text-default"
                                      }`}
                                    >
                                      {lbl}
                                    </button>
                                  );
                                })}
                              </div>

                              <OverviewViewsChart
                                timeframe={timeframe}
                                variant="desktop"
                                shouldAnimate={hasEnteredView && activeScreen === "dashboard"}
                                replaySeed={launchEnterSeed}
                              />
                            </div>
                          </div>

                          {/* Bottom 2-Column Row: Campaigns (left) + Balance (right) */}
                          <div className="gap-lg flex items-start">
                            <div className="bg-interface-surface-default border-interface-outline-default p-2xl gap-lg flex min-w-0 flex-1 flex-col rounded-xl border">
                              <p className="text-text-default text-heading-h4">Campaigns</p>
                              <ul className="gap-lg flex flex-col">
                                {CAMPAIGNS.slice(0, 5).map((camp, idx) => (
                                  <li
                                    key={`${camp.name}-${launchEnterSeed}`}
                                    style={{ animationDelay: `${idx * 45}ms` }}
                                    className={
                                      hasEnteredView && activeScreen === "dashboard"
                                        ? "animate-dash-row-enter"
                                        : ""
                                    }
                                  >
                                    <div className="bg-interface-surface-default border-interface-outline-default gap-lg px-lg py-ml flex w-full select-none items-center rounded-md border text-left">
                                      <CampaignThumb campaign={camp} />
                                      <span className="gap-s flex min-w-0 flex-1 flex-col">
                                        <span className="text-text-default text-copy-body-strong truncate">
                                          {camp.name}
                                        </span>
                                        <span className="gap-sm text-text-subtle text-copy-body-sm-regular flex items-center">
                                          <span
                                            aria-hidden="true"
                                            className="size-1.5 rounded-full bg-[#007A45] animate-pulse"
                                          />
                                          Live
                                        </span>
                                      </span>
                                      <span className="gap-md text-text-default text-copy-numeric-n2 flex shrink-0 items-center">
                                        <Eye className="size-4.5 text-text-subtle" />
                                        {camp.dashboardViews ?? camp.views}
                                      </span>
                                    </div>
                                  </li>
                                ))}
                              </ul>

                              <div className="text-text-default inline-flex select-none items-center gap-1.5 self-start text-[15px] font-semibold">
                                See all campaigns
                                <ChevronRight className="size-4" />
                              </div>
                            </div>

                            <div className="bg-interface-surface-default border-interface-outline-default p-2xl gap-lg flex w-[364px] shrink-0 flex-col rounded-xl border">
                              <p className="text-text-default text-heading-h4">Balance</p>
                              <div className="gap-xs flex flex-col">
                                <span className="text-text-subtle text-copy-body-sm-regular">
                                  Available to spend
                                </span>
                                <span className="text-text-default text-heading-h2 tabular-nums">
                                  <AnimatedMetricValue
                                    target={4260}
                                    format={(n) =>
                                      `$${n.toLocaleString("en-US", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                      })}`
                                    }
                                    shouldAnimate={hasEnteredView}
                                    replaySeed={launchEnterSeed}
                                  />
                                </span>
                              </div>
                              <div className="bg-interface-surface-default border-interface-outline-default w-full select-none rounded-md border py-3 text-center text-[15px] font-semibold text-text-default">
                                Add funds
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* TRACK -> Campaigns Screen */}
                      <div
                        inert={activeScreen !== "campaigns"}
                        className={`dash-screen-layer pr-lg py-lg overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
                          activeScreen === "campaigns"
                            ? "dash-screen-active"
                            : "dash-screen-inactive"
                        }`}
                      >
                        <div className="gap-3xl flex flex-col">
                          <div className="gap-lg flex items-center justify-between">
                            <div role="tablist" aria-label="Campaign status" className="flex items-center gap-6">
                              {STATUS_TABS.map((st) => {
                                const selected = statusFilter === st.value;
                                return (
                                  <button
                                    key={st.value}
                                    type="button"
                                    role="tab"
                                    aria-selected={selected}
                                    onClick={() => setStatusFilter(st.value)}
                                    className={`relative flex cursor-pointer items-center gap-2 pb-3 text-[15px] font-medium transition-colors ${
                                      selected ? "text-text-default" : "text-text-subtle hover:text-text-default"
                                    }`}
                                  >
                                    {st.label}
                                    <span
                                      className={`rounded-full px-2 py-0.5 text-[12px] font-medium transition-colors ${
                                        selected
                                          ? "bg-interface-outline-default text-text-default"
                                          : "bg-interface-outline-default/60 text-text-subtle"
                                      }`}
                                    >
                                      {st.count}
                                    </span>
                                    {selected && (
                                      <span
                                        aria-hidden="true"
                                        className="bg-text-default absolute inset-x-0 bottom-0 h-[2px] rounded-full transition-all duration-200"
                                      />
                                    )}
                                  </button>
                                );
                              })}
                            </div>

                            <div className="relative w-[360px] shrink-0">
                              <Search className="text-text-subtle absolute left-3.5 top-1/2 size-4 -translate-y-1/2" />
                              <input
                                type="text"
                                aria-label="Search campaigns"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search campaigns"
                                className="bg-interface-surface-default border-interface-outline-default focus:border-[#00A3FF] w-full rounded-sm border py-2.5 pl-10 pr-4 text-[14px] text-text-default outline-none transition-colors"
                              />
                            </div>
                          </div>

                          <div className="gap-md flex flex-col">
                            <p className="pl-s pb-s gap-mml flex items-center">
                              <span
                                aria-hidden="true"
                                className="size-2 shrink-0 rounded-full bg-[#007A45] animate-pulse"
                              />
                              <span className="text-text-subtle text-copy-body-sm-regular uppercase tracking-[0.06em]">
                                Live
                              </span>
                            </p>

                            {filteredCampaigns.length === 0 ? (
                              <div className="bg-interface-surface-default border-interface-outline-default rounded-md border p-8 text-center text-copy-body-regular text-text-subtle">
                                No demo campaigns match your current filter.
                              </div>
                            ) : (
                              <ul className="gap-md flex flex-col">
                                {filteredCampaigns.map((camp, idx) => (
                                  <li
                                    key={`${camp.name}-${trackEnterSeed}`}
                                    style={{ animationDelay: `${idx * 40}ms` }}
                                    className={
                                      hasEnteredView && activeScreen === "campaigns"
                                        ? "animate-dash-row-enter"
                                        : ""
                                    }
                                  >
                                    <div className="bg-interface-surface-default border-interface-outline-default gap-2xl py-mml pl-mml pr-2xl flex w-full select-none items-center rounded-md border text-left">
                                      <CampaignThumb campaign={camp} />
                                      <span className="text-text-default text-copy-body-strong min-w-0 flex-1 truncate">
                                        {camp.name}
                                      </span>
                                      <span className="gap-sm w-[88px] flex shrink-0 items-center">
                                        {camp.platforms.map((p) => renderPlatformIcon(p, "size-4.5"))}
                                      </span>
                                      <span className="text-text-subtle text-copy-body-sm-regular w-[120px] shrink-0">
                                        {camp.date}
                                      </span>
                                      <span className="gap-sm w-[88px] flex shrink-0 items-center justify-end">
                                        <Eye className="size-4.5 text-text-subtle shrink-0" />
                                        <span className="text-text-default text-copy-numeric-n2 whitespace-nowrap">
                                          {camp.views}
                                        </span>
                                      </span>
                                      <span className="text-text-default text-copy-numeric-n2 w-[104px] shrink-0 text-right whitespace-nowrap">
                                        {camp.spent}
                                      </span>
                                      <span className="gap-ml w-[148px] flex shrink-0 items-center justify-end">
                                        <span className="bg-interface-outline-default h-1.5 w-20 overflow-hidden rounded-full">
                                          <span
                                            key={`bar-${camp.name}-${trackEnterSeed}`}
                                            style={{
                                              width: `${camp.progress}%`,
                                              animationDelay: `${220 + idx * 45}ms`,
                                            }}
                                            className={`bg-[#0055AA] block h-full rounded-full ${
                                              hasEnteredView && activeScreen === "campaigns"
                                                ? "animate-dash-bar-fill"
                                                : ""
                                            }`}
                                          />
                                        </span>
                                        <span className="text-text-default text-copy-numeric-n2 w-11 text-right whitespace-nowrap">
                                          {camp.progress}%
                                        </span>
                                      </span>
                                    </div>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* VERIFY -> Analytics Screen */}
                      <div
                        inert={activeScreen !== "analytics"}
                        className={`dash-screen-layer pr-lg py-lg overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
                          activeScreen === "analytics"
                            ? "dash-screen-active"
                            : "dash-screen-inactive"
                        }`}
                      >
                        <div className="gap-lg flex flex-col">
                          <div className="gap-lg flex">
                            {ANALYTICS_KPIS.map((kpi, idx) => (
                              <div
                                key={`${kpi.label}-${verifyEnterSeed}`}
                                style={{ animationDelay: `${idx * 45}ms` }}
                                className={`bg-interface-surface-default border-interface-outline-default gap-md px-2xl py-xl flex flex-1 flex-col items-start rounded-lg border transition-transform duration-150 hover:-translate-y-[1px] ${
                                  kpi.isSpotify ? "border-[#1ED760]" : ""
                                } ${
                                  hasEnteredView && activeScreen === "analytics"
                                    ? "animate-dash-row-enter"
                                    : ""
                                }`}
                              >
                                <span className="text-text-subtle text-copy-body-regular gap-s flex items-center">
                                  {kpi.isSpotify && (
                                    <SpotifyIcon className="size-4 text-[#1ED760]" />
                                  )}
                                  {kpi.label}
                                </span>
                                <span className="text-text-default text-heading-h2 whitespace-nowrap tabular-nums">
                                  {kpi.label === "Views" && (
                                    <AnimatedMetricValue
                                      target={21.6}
                                      format={(n) => `${n.toFixed(1)}M`}
                                      shouldAnimate={hasEnteredView && activeScreen === "analytics"}
                                      replaySeed={verifyEnterSeed}
                                    />
                                  )}
                                  {kpi.label === "Spent" && (
                                    <AnimatedMetricValue
                                      target={32788}
                                      format={(n) => `$${Math.round(n).toLocaleString("en-US")}`}
                                      shouldAnimate={hasEnteredView && activeScreen === "analytics"}
                                      replaySeed={verifyEnterSeed}
                                    />
                                  )}
                                  {kpi.label === "Delivered CPM" && (
                                    <AnimatedMetricValue
                                      target={1.51}
                                      format={(n) => `$${n.toFixed(2)}`}
                                      shouldAnimate={hasEnteredView && activeScreen === "analytics"}
                                      replaySeed={verifyEnterSeed}
                                    />
                                  )}
                                  {kpi.label === "Posts" && (
                                    <AnimatedMetricValue
                                      target={839}
                                      format={(n) => `${Math.round(n)}`}
                                      shouldAnimate={hasEnteredView && activeScreen === "analytics"}
                                      replaySeed={verifyEnterSeed}
                                    />
                                  )}
                                  {kpi.label === "Spotify streams" && (
                                    <AnimatedMetricValue
                                      target={4.2}
                                      format={(n) => `1.2 → ${n.toFixed(1)}M`}
                                      shouldAnimate={hasEnteredView && activeScreen === "analytics"}
                                      replaySeed={verifyEnterSeed}
                                    />
                                  )}
                                </span>
                                <span
                                  className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[12px] font-medium ${
                                    kpi.negative
                                      ? "border-interface-outline-default bg-interface-surface-canvas text-text-subtle"
                                      : "border-[#007A45]/25 bg-[#007A45]/10 text-[#007A45]"
                                  }`}
                                >
                                  {kpi.change} {kpi.detail}
                                </span>
                              </div>
                            ))}
                          </div>

                          <div className="bg-interface-surface-default border-interface-outline-default gap-xl p-2xl flex flex-col rounded-sm border">
                            <div className="pb-md flex items-center justify-between">
                              <span className="text-text-default text-copy-body-strong">
                                Performance
                              </span>
                              <div className="gap-ml flex items-center">
                                <span className="text-text-subtle text-copy-body-sm-regular">
                                  Split by
                                </span>
                                <div
                                  role="group"
                                  aria-label="Split by"
                                  className="bg-interface-surface-canvas border-interface-outline-default inline-flex gap-1 rounded-sm border p-1"
                                >
                                  {(["daily", "cumulative"] as const).map((m) => (
                                    <button
                                      key={m}
                                      type="button"
                                      aria-pressed={splitMode === m}
                                      onClick={() => setSplitMode(m)}
                                      className={`cursor-pointer rounded-xs px-3 py-1 text-[13px] font-medium capitalize transition-colors ${
                                        splitMode === m
                                          ? "bg-interface-surface-default text-text-default shadow-xs"
                                          : "text-text-subtle hover:text-text-default"
                                      }`}
                                    >
                                      {m}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>

                            <MultiSeriesPerformanceChart
                              splitMode={splitMode}
                              variant="desktop"
                              shouldAnimate={hasEnteredView && activeScreen === "analytics"}
                              replaySeed={verifyEnterSeed}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Card Showcase */}
            <div className="md:hidden" {...pauseHandlers}>
              <div className="bg-interface-surface-default border-interface-outline-default pt-lg px-lg pb-xl gap-lg flex flex-col rounded-xl border shadow-[0_16px_40px_rgba(7,9,13,0.12)]">
                <div className="gap-md flex items-center justify-between">
                  <TesseractWordmark />
                  <span className="bg-interface-surface-canvas border-interface-outline-default gap-sm py-s pl-s pr-md rounded-xs flex items-center border">
                    <span className="bg-gradient-to-br from-[#00A3FF] to-[#0055AA] flex size-5 items-center justify-center rounded-[4px] text-[10px] font-bold text-white">
                      H
                    </span>
                    <span className="text-text-default text-copy-label">Halcyon Studios</span>
                  </span>
                </div>

                <div className="gap-md flex min-h-10 flex-wrap items-center justify-between">
                  <p className="text-text-default text-heading-h5">
                    {SCREEN_TITLES[activeScreen]}
                  </p>

                  {activeScreen === "dashboard" && (
                    <div className="bg-interface-surface-canvas border-interface-outline-default inline-flex gap-0.5 rounded-sm border p-1">
                      {(["7d", "30d", "90d", "all"] as const).map((tf) => (
                        <button
                          key={tf}
                          type="button"
                          onClick={() => setTimeframe(tf)}
                          className={`rounded-xs px-2 py-1 text-[11px] font-medium ${
                            timeframe === tf
                              ? "bg-interface-surface-default text-text-default shadow-xs"
                              : "text-text-subtle"
                          }`}
                        >
                          {tf === "all" ? "All time" : tf.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  )}

                  {activeScreen === "campaigns" && (
                    <div className="bg-[#0055AA] inline-flex select-none items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-semibold text-white">
                      <Plus className="size-3.5" />
                      New Campaign
                    </div>
                  )}
                </div>

                {activeScreen === "dashboard" && (
                  <div className="animate-dash-row-enter flex flex-col gap-4">
                    <div className="bg-interface-surface-canvas border-interface-outline-default p-xl gap-xl flex flex-col rounded-lg border">
                      <p className="text-text-default text-heading-h4">
                        <span className="text-[#007A45] tabular-nums">
                          <AnimatedMetricValue
                            target={17}
                            format={(n) => `${Math.round(n)}%`}
                            shouldAnimate={hasEnteredView}
                            replaySeed={launchEnterSeed}
                            durationMs={700}
                          />
                        </span>{" "}
                        more views than you paid for
                      </p>
                      <div className="gap-ml flex flex-col">
                        <div className="bg-interface-surface-default border-interface-outline-default px-lg py-md flex items-center justify-between rounded-sm border">
                          <span className="text-text-subtle text-copy-body-sm-strong">
                            Verified views
                          </span>
                          <span className="text-text-default text-copy-numeric-n2 tabular-nums">
                            <AnimatedMetricValue
                              target={activeTimeData.viewsMillions}
                              format={(n) => `${n.toFixed(1)}M`}
                              shouldAnimate={hasEnteredView}
                              replaySeed={launchEnterSeed}
                              fromZeroOnReplay
                            />
                          </span>
                        </div>
                        <div className="bg-interface-surface-default border-interface-outline-default px-lg py-md flex items-center justify-between rounded-sm border">
                          <span className="text-text-subtle text-copy-body-sm-strong">Spent</span>
                          <span className="text-text-default text-copy-numeric-n2 tabular-nums">
                            <AnimatedMetricValue
                              target={activeTimeData.spentAmount}
                              format={(n) => `$${Math.round(n).toLocaleString("en-US")}`}
                              shouldAnimate={hasEnteredView}
                              replaySeed={launchEnterSeed}
                              fromZeroOnReplay
                            />
                          </span>
                        </div>
                      </div>
                      <OverviewViewsChart
                        timeframe={timeframe}
                        variant="mobile"
                        shouldAnimate={hasEnteredView && activeScreen === "dashboard"}
                        replaySeed={launchEnterSeed}
                      />
                    </div>

                    <div className="bg-interface-surface-canvas border-interface-outline-default p-xl gap-ml flex flex-col rounded-xl border">
                      <div className="flex items-center justify-between">
                        <p className="text-text-default text-heading-h5">Campaigns</p>
                        <span className="text-[#0055AA] select-none text-xs font-semibold">
                          See all
                        </span>
                      </div>
                      <ul className="gap-ml flex flex-col">
                        {CAMPAIGNS.slice(0, 3).map((camp, idx) => (
                          <li
                            key={`${camp.name}-${launchEnterSeed}`}
                            style={{ animationDelay: `${idx * 45}ms` }}
                            className={`bg-interface-surface-default border-interface-outline-default gap-ml px-lg py-ml flex items-center rounded-md border ${
                              hasEnteredView && activeScreen === "dashboard"
                                ? "animate-dash-row-enter"
                                : ""
                            }`}
                          >
                            <CampaignThumb campaign={camp} sizeClass="size-10" />
                            <span className="gap-xs flex min-w-0 flex-1 flex-col">
                              <span className="text-text-default text-copy-body-sm-strong truncate">
                                {camp.name}
                              </span>
                              <span className="gap-sm text-text-subtle text-copy-caption flex items-center">
                                <span
                                  aria-hidden="true"
                                  className="size-1.5 rounded-full bg-[#007A45] animate-pulse"
                                />
                                Live
                              </span>
                            </span>
                            <span className="gap-sm flex shrink-0 items-center text-text-default text-copy-numeric-n3-strong">
                              <Eye className="size-4 text-text-subtle" />
                              {camp.dashboardViews ?? camp.views}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-interface-surface-canvas border-interface-outline-default p-lg flex items-center justify-between rounded-lg border">
                      <div>
                        <p className="text-text-subtle text-copy-caption">Available to spend</p>
                        <p className="text-text-default text-heading-h5 tabular-nums">
                          <AnimatedMetricValue
                            target={4260}
                            format={(n) =>
                              `$${n.toLocaleString("en-US", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}`
                            }
                            shouldAnimate={hasEnteredView}
                            replaySeed={launchEnterSeed}
                          />
                        </p>
                      </div>
                      <div className="bg-interface-surface-default border-interface-outline-default select-none rounded-sm border px-3 py-1.5 text-xs font-semibold text-text-default">
                        Add funds
                      </div>
                    </div>
                  </div>
                )}

                {activeScreen === "campaigns" && (
                  <div className="animate-dash-row-enter flex flex-col gap-3">
                    <div className="flex items-center gap-4 border-b border-interface-outline-default pb-2">
                      {STATUS_TABS.filter((s) => s.value === "live" || s.value === "ended").map((st) => (
                        <button
                          key={st.value}
                          type="button"
                          onClick={() => setStatusFilter(st.value)}
                          className={`text-xs font-medium ${
                            statusFilter === st.value
                              ? "text-text-default font-semibold"
                              : "text-text-subtle"
                          }`}
                        >
                          {st.label} ({st.count})
                        </button>
                      ))}
                    </div>
                    <ul className="gap-md flex flex-col">
                      {CAMPAIGNS.slice(0, 6).map((camp, idx) => (
                        <li
                          key={`${camp.name}-${trackEnterSeed}`}
                          style={{ animationDelay: `${idx * 40}ms` }}
                          className={`bg-interface-surface-canvas border-interface-outline-default gap-ml p-ml flex flex-col rounded-md border ${
                            hasEnteredView && activeScreen === "campaigns"
                              ? "animate-dash-row-enter"
                              : ""
                          }`}
                        >
                          <div className="gap-ml flex items-center">
                            <CampaignThumb campaign={camp} sizeClass="size-10" />
                            <div className="gap-s flex min-w-0 flex-1 flex-col">
                              <span className="text-text-default text-copy-body-sm-strong truncate">
                                {camp.name}
                              </span>
                              <span className="gap-md flex items-center">
                                <span className="gap-sm flex">
                                  {camp.platforms.map((p) => renderPlatformIcon(p, "size-3.5"))}
                                </span>
                                <span className="text-text-subtle text-copy-caption whitespace-nowrap">
                                  {camp.date}
                                </span>
                              </span>
                            </div>
                            <span className="gap-sm flex shrink-0 items-center text-text-default text-copy-numeric-n3-strong">
                              <Eye className="size-3.5 text-text-subtle" />
                              {camp.views}
                            </span>
                          </div>
                          <div className="gap-ml flex items-center">
                            <span className="text-text-default text-copy-numeric-n3-strong whitespace-nowrap">
                              {camp.spent}
                            </span>
                            <span className="bg-interface-outline-default h-1.5 min-w-0 flex-1 overflow-hidden rounded-full">
                              <span
                                key={`mbar-${camp.name}-${trackEnterSeed}`}
                                style={{
                                  width: `${camp.progress}%`,
                                  animationDelay: `${160 + idx * 45}ms`,
                                }}
                                className={`bg-[#0055AA] block h-full rounded-full ${
                                  hasEnteredView && activeScreen === "campaigns"
                                    ? "animate-dash-bar-fill"
                                    : ""
                                }`}
                              />
                            </span>
                            <span className="text-text-default text-copy-numeric-n3-strong w-11 text-right whitespace-nowrap">
                              {camp.progress}%
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeScreen === "analytics" && (
                  <div className="animate-dash-row-enter flex flex-col gap-4">
                    <div className="gap-ml grid grid-cols-2">
                      {ANALYTICS_KPIS.map((kpi, idx) => (
                        <div
                          key={`${kpi.label}-${verifyEnterSeed}`}
                          style={{ animationDelay: `${idx * 45}ms` }}
                          className={`bg-interface-surface-canvas border-interface-outline-default gap-md p-lg flex flex-col items-start rounded-md border ${
                            kpi.isSpotify ? "col-span-2 border-[#1ED760]" : ""
                          } ${
                            hasEnteredView && activeScreen === "analytics"
                              ? "animate-dash-row-enter"
                              : ""
                          }`}
                        >
                          <span className="text-text-subtle text-copy-body-sm-regular gap-s flex items-center">
                            {kpi.isSpotify && <SpotifyIcon className="size-4 text-[#1ED760]" />}
                            {kpi.label}
                          </span>
                          <span className="text-text-default text-heading-h4 tabular-nums">
                            {kpi.label === "Views" && (
                              <AnimatedMetricValue
                                target={21.6}
                                format={(n) => `${n.toFixed(1)}M`}
                                shouldAnimate={hasEnteredView && activeScreen === "analytics"}
                                replaySeed={verifyEnterSeed}
                              />
                            )}
                            {kpi.label === "Spent" && (
                              <AnimatedMetricValue
                                target={32788}
                                format={(n) => `$${Math.round(n).toLocaleString("en-US")}`}
                                shouldAnimate={hasEnteredView && activeScreen === "analytics"}
                                replaySeed={verifyEnterSeed}
                              />
                            )}
                            {kpi.label === "Delivered CPM" && (
                              <AnimatedMetricValue
                                target={1.51}
                                format={(n) => `$${n.toFixed(2)}`}
                                shouldAnimate={hasEnteredView && activeScreen === "analytics"}
                                replaySeed={verifyEnterSeed}
                              />
                            )}
                            {kpi.label === "Posts" && (
                              <AnimatedMetricValue
                                target={839}
                                format={(n) => `${Math.round(n)}`}
                                shouldAnimate={hasEnteredView && activeScreen === "analytics"}
                                replaySeed={verifyEnterSeed}
                              />
                            )}
                            {kpi.label === "Spotify streams" && (
                              <AnimatedMetricValue
                                target={4.2}
                                format={(n) => `1.2 → ${n.toFixed(1)}M`}
                                shouldAnimate={hasEnteredView && activeScreen === "analytics"}
                                replaySeed={verifyEnterSeed}
                              />
                            )}
                          </span>
                          <span className="text-[#007A45] text-xs font-medium">{kpi.change}</span>
                        </div>
                      ))}
                    </div>

                    <div className="bg-interface-surface-canvas border-interface-outline-default gap-lg p-lg flex flex-col rounded-sm border">
                      <div className="gap-md flex items-center justify-between">
                        <span className="text-text-default text-copy-body-sm-strong">
                          Performance
                        </span>
                        <div className="bg-interface-surface-default border-interface-outline-default inline-flex gap-1 rounded-sm border p-1">
                          {(["daily", "cumulative"] as const).map((m) => (
                            <button
                              key={m}
                              type="button"
                              onClick={() => setSplitMode(m)}
                              className={`rounded-xs px-2 py-0.5 text-[11px] font-medium capitalize ${
                                splitMode === m
                                  ? "bg-interface-surface-canvas text-text-default font-semibold"
                                  : "text-text-subtle"
                              }`}
                            >
                              {m}
                            </button>
                          ))}
                        </div>
                      </div>
                      <MultiSeriesPerformanceChart
                        splitMode={splitMode}
                        variant="mobile"
                        shouldAnimate={hasEnteredView && activeScreen === "analytics"}
                        replaySeed={verifyEnterSeed}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
