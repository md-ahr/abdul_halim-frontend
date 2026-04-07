import type { SVGProps } from "react";

export function MenuClose({
  width = 24,
  height = 24,
  stroke = "white",
  strokeWidth = "2",
  ...props
}: Readonly<SVGProps<SVGSVGElement>>) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Menu Close icon"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M18 6L6 18M6 6l12 12"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}
