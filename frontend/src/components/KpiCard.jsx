import React from "react";

// Modern icon set for different metric types
const MetricIcons = {
  default: ({ className = "w-6 h-6" }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M3 13h8V3H3v10zM13 21h8V11h-8v10zM13 3v6h8V3h-8zM3 21h8v-8H3v8z" />
    </svg>
  ),
  revenue: ({ className = "w-6 h-6" }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 8h6m-5 0a3 3 0 110 6H9l3 3m-3-6h6m6 1a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  ),
  growth: ({ className = "w-6 h-6" }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M23 6l-9.5 9.5-5-5L1 18" />
      <path d="M17 6h6v6" />
    </svg>
  ),
  document: ({ className = "w-6 h-6" }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  ),
  clock: ({ className = "w-6 h-6" }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
};

export default function KpiCard({
  title,
  value,
  iconType = "default",
  className = "",
}) {
  const IconComponent = MetricIcons[iconType] || MetricIcons.default;

  const getIconColor = (type) => {
    return kpiCardStyles.iconColors[type] || kpiCardStyles.iconColors.default;
  };

  return (
    <div className={`${kpiCardStyles.cardContainer} ${className}`}>
      {/* Animated background gradient on hover */}
      <div className={kpiCardStyles.animatedBackground} />

      <div className={kpiCardStyles.content}>
        <div className={kpiCardStyles.headerContainer}>
          <div className={kpiCardStyles.mainContent}>
            <div className={kpiCardStyles.iconTrendContainer}>
              <div
                className={`${kpiCardStyles.iconContainer} ${getIconColor(
                  iconType,
                )}`}
              >
                <IconComponent className={kpiCardStyles.icon} />
              </div>
            </div>

            <div className={kpiCardStyles.textContent}>
              <div className={kpiCardStyles.title}>{title}</div>
              <div className={kpiCardStyles.value}>{value}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle corner accent */}
      <div className={kpiCardStyles.cornerAccent} />
    </div>
  );
}

const kpiCardStyles = {
  // Card Container
  cardContainer:
    "group relative bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/60 shadow-sm hover:shadow-xl transition-all duration-500 ease-out hover:scale-[1.02] hover:border-gray-300/60 overflow-hidden",

  // Background Effects
  animatedBackground:
    "absolute inset-0 bg-gradient-to-br from-blue-50/0 via-indigo-50/0 to-purple-50/0 group-hover:from-blue-50/30 group-hover:via-indigo-50/20 group-hover:to-purple-50/10 transition-all duration-500 ease-out",
  cornerAccent:
    "absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-blue-500/5 to-transparent rounded-bl-2xl",

  // Content
  content: "relative z-10",
  headerContainer: "flex items-center justify-between",
  mainContent: "flex-1 min-w-0",
  iconTrendContainer: "flex items-center gap-3 mb-3",

  // Icon
  iconContainer:
    "p-3 rounded-xl bg-gradient-to-br shadow-lg group-hover:scale-110 transition-transform duration-300",
  icon: "w-5 h-5 text-white",

  // Trend Badge
  trendBadge:
    "inline-flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium",
  trendBadgePositive: "text-emerald-600 bg-emerald-50 border-emerald-200",
  trendBadgeNegative: "text-rose-600 bg-rose-50 border-rose-200",
  trendBadgeNeutral: "text-gray-600 bg-gray-50 border-gray-200",
  trendIcon: "w-3 h-3",
  trendIconNegative: "rotate-180",

  // Text Content
  textContent: "space-y-2",
  title: "text-sm font-medium text-gray-600 tracking-wide uppercase",
  value: "text-2xl lg:text-3xl font-bold text-gray-900 tracking-tight",

  // Hint
  hint: "text-xs text-gray-500 font-medium flex items-center gap-1",
  hintIcon: "w-3 h-3",

  // Progress Bar
  progressContainer: "mt-4 space-y-2",
  progressLabels: "flex justify-between text-xs text-gray-500",
  progressBar: "w-full bg-gray-200/60 rounded-full h-1.5 overflow-hidden",
  progressFill:
    "h-1.5 rounded-full bg-gradient-to-r transition-all duration-1000 ease-out",

  // Icon Color Variants
  iconColors: {
    default: "from-blue-500 to-indigo-600",
    revenue: "from-emerald-500 to-green-600",
    growth: "from-blue-500 to-cyan-600",
    document: "from-indigo-500 to-purple-600",
    clock: "from-amber-500 to-orange-600",
  },

  // Progress Fill Widths
  progressWidths: {
    revenue: "75%",
    growth: "85%",
    default: "65%",
  },
};
