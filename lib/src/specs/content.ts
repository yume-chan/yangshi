export interface CssContent {
  content:
    "normal" | "none" | `'${string}'` | `"${string}"` | `attr(${string})`;
}
