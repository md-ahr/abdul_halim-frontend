import type { SVGProps } from "react";

export function ChevronLeft({
  width = 24,
  height = 24,
  stroke = "black",
  strokeWidth = "1.5",
  ...props
}: Readonly<SVGProps<SVGSVGElement>>) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Chevron Left icon"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M15 6L9 12L15 18"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
