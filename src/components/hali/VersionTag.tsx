export type VersionTagProps = {
  version: number | string;
  label?: string;
  status?: "current" | "draft" | "superseded";
  date?: string;
};

export function VersionTag({ version, label, status = "current", date }: VersionTagProps) {
  const c =
    status === "current"
      ? ["var(--n-900)", "var(--n-0)", "var(--n-900)"]
      : status === "draft"
        ? ["transparent", "var(--text-secondary)", "var(--n-400)"]
        : ["transparent", "var(--text-tertiary)", "var(--n-300)"];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        font: "var(--type-reference)",
        color: "var(--text-secondary)",
      }}
    >
      <span
        style={{
          padding: "3px 6px",
          borderRadius: "var(--radius-xs)",
          background: c[0],
          color: c[1],
          border: "1px " + (status === "draft" ? "dashed" : "solid") + " " + c[2],
          textDecoration: status === "superseded" ? "line-through" : undefined,
        }}
      >
        {label ? label + " " : ""}v{version}
      </span>
      {status === "current" && <span>Current</span>}
      {status === "superseded" && <span>Superseded</span>}
      {status === "draft" && <span>Draft</span>}
      {date && <span>· {date}</span>}
    </span>
  );
}
