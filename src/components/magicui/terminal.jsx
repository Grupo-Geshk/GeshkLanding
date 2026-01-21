/* eslint-disable no-unused-vars */
// src/components/magicui/terminal.jsx
import { memo, useEffect, useMemo, useRef, useState } from "react";

function useTypewriter(lines, speed = 22, lineDelay = 300) {
  const [typed, setTyped] = useState(() => lines.map(() => ""));
  const [done, setDone] = useState(false);

  useEffect(() => {
    let li = 0, ci = 0;
    let tId;

    const typeNext = () => {
      if (li >= lines.length) { setDone(true); return; }
      const line = lines[li];
      if (ci <= line.length) {
        setTyped(prev => {
          const copy = [...prev]; copy[li] = line.slice(0, ci); return copy;
        });
        ci += 1;
        tId = setTimeout(typeNext, speed);
      } else {
        li += 1; ci = 0;
        tId = setTimeout(typeNext, lineDelay);
      }
    };

    typeNext();
    return () => clearTimeout(tId);
  }, [JSON.stringify(lines), speed, lineDelay]);

  return { typed, done };
}

function Terminal({ title = "bash", lines = [], className = "", speed = 22, lineDelay = 300 }) {
  const { typed, done } = useTypewriter(lines, speed, lineDelay);
  const all = useMemo(() => typed.map((t, i) => ({ t, full: lines[i] })), [typed, lines]);

  return (
    <div
      className={
        "rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] " +
        "text-[hsl(var(--card-foreground))] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.35)] backdrop-blur " +
        className
      }
    >
      <div className="flex items-center justify-between rounded-t-2xl border-b border-[hsl(var(--border))] px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
        </div>
        <div className="text-xs/5 text-[hsl(var(--muted-foreground))]">{title}</div>
      </div>

      <div className="px-4 py-4">
        <pre className="whitespace-pre-wrap text-sm leading-6">
          <code>
            {all.map((l, i) => (
              <div key={i}>
                <span className="text-[hsl(var(--muted-foreground))]">$</span>{" "}
                <span>{l.t}</span>
                {i === all.findIndex(x => x.t.length < x.full.length) && (
                  <span className="ml-0.5 inline-block h-4 w-2 translate-y-[2px] animate-pulse bg-[hsl(var(--foreground))]" />
                )}
              </div>
            ))}
            {done && <div className="text-[hsl(var(--muted-foreground))]">$</div>}
          </code>
        </pre>
      </div>
    </div>
  );
}

export default memo(Terminal);
