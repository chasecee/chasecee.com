import { getIconSvg, type IconSize } from "./icons";

interface IconProps {
  icon: string;
  size?: IconSize;
  className?: string;
  ariaHidden?: boolean;
}

export default function Icon({
  icon,
  size = 24,
  className,
  ariaHidden = true,
}: IconProps) {
  const svg = getIconSvg(icon, { size, className });

  return (
    <span
      className="inline-flex"
      aria-hidden={ariaHidden}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
