import {
  Accessibility,
  Activity,
  BellRing,
  BookOpen,
  Bug,
  Calculator,
  CalendarDays,
  CloudSun,
  FileText,
  IndianRupee,
  Info,
  Languages,
  Layers,
  Library,
  Lightbulb,
  MessageCircle,
  Mic,
  Radio,
  ScanLine,
  Shrub,
  Sparkles,
  Sprout,
  Stethoscope,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const byKey: Record<string, LucideIcon> = {
  doctor: Stethoscope,
  scanner: ScanLine,
  price: IndianRupee,
  soil: Layers,
  crops: Sprout,
  diseases: Bug,
  assistant: MessageCircle,
  weather: CloudSun,
  reports: FileText,
  tips: Lightbulb,
  explain: Info,
  voice: Mic,
  weed: Shrub,
};

const byTag: Record<string, LucideIcon> = {
  AI: Sparkles,
  TOOLS: Wrench,
  GUIDE: BookOpen,
  REPORTS: FileText,
  MONITOR: Activity,
  LANGUAGE: Languages,
  LIBRARY: Library,
  LIVE: Radio,
  PLANNER: CalendarDays,
  ALERT: BellRing,
  CALCULATOR: Calculator,
  ACCESS: Accessibility,
  VOICE: Mic,
};

/** Line icon for a tool: chosen by the tool's key, then by its tag. */
export function FeatureIcon({ featureKey, tag }: { featureKey: string; tag: string }) {
  const Icon = byKey[featureKey] ?? byTag[tag] ?? Sparkles;
  return <Icon size={20} strokeWidth={1.8} aria-hidden />;
}
