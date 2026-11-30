// Built by draw-icons from ./source (see icons.yaml at the repo root). Don't edit the .svg files here.
import arrowsDiagonalOut from "./arrows-diagonal-out.svg?raw";
import asterisk from "./asterisk.svg?raw";
import chevronDown from "./chevron-down.svg?raw";
import chevronRight from "./chevron-right.svg?raw";
import fileText from "./file-text.svg?raw";
import heart from "./heart.svg?raw";
import squareArrowOutUpRight from "./square-arrow-out-up-right.svg?raw";

export const ICONS = {
  asterisk,
  chevronDown,
  chevronRight,
  externalLink: squareArrowOutUpRight,
  fileText,
  heart,
  maximize2: arrowsDiagonalOut,
} as const;

// Drawn and checked for these sizes only; others blur.
export type IconSize = 12 | 14 | 16 | 24;

interface IconSvgOptions {
  size?: IconSize;
  className?: string;
}

export function getIconSvg(
  icon: string,
  { size = 24, className }: IconSvgOptions = {},
): string {
  let svg = icon.trim();
  svg = svg.replace(/width="[^"]*"/, `width="${size}"`);
  svg = svg.replace(/height="[^"]*"/, `height="${size}"`);
  if (className) svg = svg.replace("<svg ", `<svg class="${className}" `);
  return svg;
}
