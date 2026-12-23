type ClassPart = string | false | null | undefined;

/** Joins class names, skipping falsy values: cx(a, cond && b). */
export function cx(...parts: ClassPart[]): string {
  return parts.filter(Boolean).join(" ");
}
