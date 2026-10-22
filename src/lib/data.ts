import resources from "./resource-directory.json";
export const CATEGORIES = [
  { slug: "pregnancy", name: "Pregnancy", icon: "🤰", tools: 9, accent: "#EC4899", accentLight: "#FDF2F8", accentBorder: "rgba(236,72,153,0.2)", desc: "Due dates, weight tracking, fetal growth, ovulation" },
  { slug: "fitness", name: "Fitness", icon: "💪", tools: 8, accent: "#8B5CF6", accentLight: "#F5F3FF", accentBorder: "rgba(139,92,246,0.2)", desc: "TDEE, macros, body composition, strength" },
  { slug: "body-metrics", name: "Body Metrics", icon: "📐", tools: 9, accent: "#10B981", accentLight: "#ECFDF5", accentBorder: "rgba(16,185,129,0.2)", desc: "BMI, BMR, and body measurement guides" },
  { slug: "mental-health", name: "Mental Health", icon: "🧠", tools: 7, accent: "#3B82F6", accentLight: "#EFF6FF", accentBorder: "rgba(59,130,246,0.2)", desc: "Stress, anxiety, burnout, sleep quality" },
  { slug: "conditions", name: "Conditions", icon: "🩺", tools: 7, accent: "#F59E0B", accentLight: "#FFFBEB", accentBorder: "rgba(245,158,11,0.2)", desc: "A1C, GFR, anemia, kidney function" },
] as const;

export type ResourceKind = "calculator" | "guide" | "tracker" | "search" | "questionnaire";
export type Resource = {slug:string; name:string; category:string; desc:string; popular:boolean; live:boolean; kind:ResourceKind};
export const TOOLS = resources as Resource[];
export function resourceLabel(kind: ResourceKind): string {
  return {calculator:"Calculator and method",guide:"Information guide",tracker:"Tracker and guide",search:"Guide search",questionnaire:"Screening questionnaire"}[kind];
}

export const FEATURED_ARTICLES = [
  { title: "BMI and Body-Fat Percentage", category: "body-metrics", readTime: "15 min", desc: "What each measure describes, with CDC screening limits and source-linked measurement guidance." },
  { title: "Understanding Total Daily Energy Expenditure", category: "fitness", readTime: "18 min", desc: "Resting energy, activity assumptions and worked examples, with predictive-equation limits." },
  { title: "Pregnancy Weight Gain: Guidance and Limits", category: "pregnancy", readTime: "4 min", desc: "CDC population ranges, pregnancy context and the limits of interpreting weight changes alone." },
];

export function getCategoryBySlug(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}
