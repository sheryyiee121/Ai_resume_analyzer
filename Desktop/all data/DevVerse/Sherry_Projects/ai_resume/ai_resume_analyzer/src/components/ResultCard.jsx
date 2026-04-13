const iconMap = {
  strengths: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  weaknesses: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4.5c-.77-.833-2.694-.833-3.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
    </svg>
  ),
  keywords: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
    </svg>
  ),
  rewrite: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  ),
};

const themeMap = {
  strengths: {
    accent: "#22c55e",
    iconBg: "bg-emerald-500/10",
    iconText: "text-emerald-400",
    title: "text-emerald-400",
    dot: "bg-emerald-500",
    badge: "bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20",
    itemBg: "hover:bg-emerald-500/5",
  },
  weaknesses: {
    accent: "#f59e0b",
    iconBg: "bg-amber-500/10",
    iconText: "text-amber-400",
    title: "text-amber-400",
    dot: "bg-amber-500",
    badge: "bg-amber-500/10 text-amber-400 ring-1 ring-amber-500/20",
    itemBg: "hover:bg-amber-500/5",
  },
  keywords: {
    accent: "#ef4444",
    iconBg: "bg-red-500/10",
    iconText: "text-red-400",
    title: "text-red-400",
    dot: "bg-red-500",
    badge: "bg-red-500/10 text-red-400 ring-1 ring-red-500/20",
    itemBg: "hover:bg-red-500/5",
  },
  rewrite: {
    accent: "#a855f7",
    iconBg: "bg-purple-500/10",
    iconText: "text-purple-400",
    title: "text-purple-400",
    dot: "bg-purple-500",
    badge: "bg-purple-500/10 text-purple-400 ring-1 ring-purple-500/20",
    itemBg: "hover:bg-purple-500/5",
  },
};

export default function ResultCard({ type, title, items }) {
  const theme = themeMap[type];
  const icon = iconMap[type];

  if (!items || items.length === 0) return null;

  return (
    <div className="group rounded-2xl bg-[#111111] border border-[#1e1e1e] p-6 transition-all duration-300 hover:border-[#2a2a2a] hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.5)]">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${theme.iconBg} ${theme.iconText}`}>
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={`text-sm font-bold uppercase tracking-wider ${theme.title}`}>
            {title}
          </h3>
        </div>
        <span className={`text-xs font-mono font-bold px-3 py-1 rounded-full ${theme.badge}`}>
          {items.length}
        </span>
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#2a2a2a] to-transparent mb-5" />

      {/* Content */}
      {type === "keywords" ? (
        <div className="flex flex-wrap gap-2">
          {items.map((item, i) => (
            <span
              key={i}
              className={`text-xs font-medium px-3.5 py-2 rounded-xl ${theme.badge} transition-all duration-200 hover:scale-105 cursor-default`}
            >
              {item}
            </span>
          ))}
        </div>
      ) : type === "rewrite" ? (
        <div className="space-y-5">
          {items.map((item, i) => (
            <div key={i} className="space-y-3">
              <div className="rounded-xl bg-red-500/5 border border-red-500/10 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-bold font-mono uppercase tracking-widest text-red-400 bg-red-500/10 px-2 py-0.5 rounded-md">
                    Original
                  </span>
                </div>
                <p className="text-sm text-[#888] leading-relaxed line-through decoration-red-500/30">
                  {item.original}
                </p>
              </div>
              <div className="rounded-xl bg-emerald-500/5 border border-emerald-500/10 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-bold font-mono uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                    Improved
                  </span>
                </div>
                <p className="text-sm text-white/90 leading-relaxed">
                  {item.improved}
                </p>
              </div>
              {i < items.length - 1 && (
                <div className="h-px bg-[#1e1e1e] my-2" />
              )}
            </div>
          ))}
        </div>
      ) : (
        <ul className="space-y-1">
          {items.map((item, i) => (
            <li
              key={i}
              className={`flex items-start gap-3 px-3 py-2.5 rounded-xl transition-colors duration-200 ${theme.itemBg}`}
            >
              <span className={`shrink-0 w-1.5 h-1.5 rounded-full mt-[7px] ${theme.dot}`} />
              <span className="text-sm text-[#ccc] leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
