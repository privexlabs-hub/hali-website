import type { CSSProperties } from "react";

export type IconProps = {
  name: string;
  size?: number;
  label?: string;
  color?: string;
  style?: CSSProperties;
};

/** Lucide icon-font glyph. Decorative unless `label` is given. */
export function Icon({ name, size = 18, label, color, style }: IconProps) {
  return (
    <i
      className={"icon-" + name}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{
        fontSize: size,
        lineHeight: 1,
        width: size,
        height: size,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        color: color || "currentColor",
        flex: "none",
        fontStyle: "normal",
        ...style,
      }}
    />
  );
}
