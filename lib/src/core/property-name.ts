import { FlowRelativeProperties } from "./flow-relative.js";

const WindowDragLegacyValues: Record<string, string> = {
  move: "drag",
  none: "no-drag",
};

export function toCssProperty(name: string): string {
  // `paddingTop` to `padding-top`
  // `WebkitAnimationName` to `-webkit-animation-name`
  // `--customProperty` to `--custom-property
  name = name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

  name = FlowRelativeProperties[name] ?? name;

  return name;
}

export function toCssProperties(
  name: string,
  value: unknown,
): [property: string, value: unknown][] {
  const property = toCssProperty(name);

  if (property === "window-drag") {
    // `window-drag` standardizes `app-region` and `-webkit-app-region`.
    // https://drafts.csswg.org/css-ui-4/#window-drag
    const legacyValue =
      typeof value === "string"
        ? (WindowDragLegacyValues[value] ?? value)
        : value;

    return [
      [property, value],
      ["app-region", legacyValue],
      ["-webkit-app-region", legacyValue],
    ];
  }

  return [[property, value]];
}
