export function SearchForm({ action = "/search", defaultValue = "", placeholder = "Search prompts..." }: { action?: string; defaultValue?: string; placeholder?: string }) {
  return (
    <form action={action} method="get" style={{ display: "flex", gap: 10, width: "100%", maxWidth: 720 }}>
      <label className="h-visually-hidden" htmlFor="q">Search prompts</label>
      <input
        id="q"
        name="q"
        type="search"
        defaultValue={defaultValue}
        placeholder={placeholder}
        style={{ flex: 1, minWidth: 0, minHeight: 48, padding: "0 14px", borderRadius: 10, border: "1px solid var(--border-default)", background: "var(--surface-card)", color: "var(--text-primary)", font: "15px var(--font-sans)" }}
      />
      <button type="submit" className="btn-primary" style={{ minHeight: 48, border: 0, cursor: "pointer" }}>Search</button>
    </form>
  );
}
