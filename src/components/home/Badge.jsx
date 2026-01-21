// src/components/home/Badge.jsx
export default function Badge({ label, tone = "info" }) {
  const toneMap = {
    info: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300",
    success: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
    warning: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
    purple: "bg-purple-100 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300",
    gray: "bg-zinc-100 text-zinc-700 dark:bg-zinc-700/40 dark:text-zinc-300",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${toneMap[tone]}`}>
      {label}
    </span>
  );
}
