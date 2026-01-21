// src/components/ui/AnimatedListCards.jsx
"use client";

import { cn } from "@/lib/utils";
import { AnimatedList } from "@/components/magicui/animated-list";
import NotificationCard from "./NotificationCard";

export default function AnimatedListCards({ items = [], className }) {
  // Si no pasan items, usamos demo
  const demo = [
    { name: "Payment received", description: "Magic UI", icon: "💸", color: "#00C9A7" },
    { name: "User signed up", description: "Magic UI", icon: "👤", color: "#FFB800" },
    { name: "New message", description: "Magic UI", icon: "💬", color: "#FF3D71" },
    { name: "New event", description: "Magic UI", icon: "🗞️", color: "#1E86FF" },
  ];
  const data = items.length ? items : Array.from({ length: 10 }, () => demo).flat();

  return (
    <div className={cn("relative flex h-[500px] w-full flex-col overflow-hidden p-2", className)}>
      <AnimatedList>
        {data.map((item, idx) => (
          <NotificationCard key={`${item.name}-${idx}`} {...item} />
        ))}
      </AnimatedList>

      {/* Fade bottom */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-background" />
    </div>
  );
}
