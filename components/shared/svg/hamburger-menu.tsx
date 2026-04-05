import type { SVGProps } from "react";

export function HamburgerMenu({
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
      aria-label="Hamburger Menu icon"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M4 6H20M4 12H20M4 18H20"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
