import type { CSSProperties } from "react";
import type { Audience } from "./CommercialState";

export type RevisionRoundsProps = {
  included?: number;
  completed?: number;
  inProgress?: boolean;
  extra?: ("approved" | "proposed")[];
  audience?: Audience;
  style?: CSSProperties;
};

const SEG: Record<"done" | "current" | "open", CSSProperties> = {
  done: { background: "var(--n-700)", border: "1.5px solid var(--n-700)" },
  current: { background: "linear-gradient(90deg,var(--n-700) 50%,transparent 50%)", border: "1.5px solid var(--n-700)" },
  open: { background: "transparent", border: "1.5px solid var(--n-300)" },
};

export function RevisionRounds({
  included = 2,
  completed = 0,
  inProgress = false,
  extra = [],
  audience = "agency",
  style,
}: RevisionRoundsProps) {
  const segs: (keyof typeof SEG)[] = [];
  for (let i = 0; i < included; i++) {
    segs.push(i < completed ? "done" : i === completed && inProgress ? "current" : "open");
  }
  const usedAll = completed >= included;
  const summary =
    audience === "client"
      ? usedAll
        ? "Your " + included + " included revision rounds are complete"
        : inProgress
          ? "Round " + (completed + 1) + " of " + included + " included rounds is underway"
          : included - completed + " of " + included + " included revision rounds remaining"
      : inProgress
        ? "Round " + (completed + 1) + " of " + included + " in progress"
        : completed + " of " + included + " included rounds completed";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, ...style }}>
      <div style={{ display: "flex", gap: 4 }} aria-hidden="true">
        {segs.map((s, i) => (
          <span key={i} style={{ height: 8, width: 28, borderRadius: 2, ...SEG[s] }} />
        ))}
        {extra.map((e, i) => (
          <span
            key={"x" + i}
            style={{
              height: 8,
              width: 28,
              borderRadius: 2,
              border: "1.5px " + (e === "approved" ? "solid var(--sea-600)" : "dashed var(--blue-500)"),
              background: e === "approved" ? "var(--sea-100)" : "transparent",
            }}
          />
        ))}
      </div>
      <div style={{ font: "var(--type-supporting)", color: "var(--text-secondary)" }}>
        {summary}
        {extra.length > 0 && (
          <span>
            {" "}
            · {extra.length} additional {extra.length > 1 ? "rounds" : "round"}{" "}
            {extra.every((e) => e === "approved") ? "approved" : "proposed"}
          </span>
        )}
      </div>
    </div>
  );
}
