import { cn } from "@/lib";
import { Moon } from "../../svg/moon";
import { Sun } from "../../svg/sun";

type ThemeToggleProps = Readonly<{
  isDark: boolean;
  onSelectDark: () => void;
  onSelectLight: () => void;
}>;

export function ThemeToggle({ isDark, onSelectDark, onSelectLight }: ThemeToggleProps) {
  return (
    <div className="relative flex h-11 w-20 shrink-0 items-stretch rounded-full bg-neutral-700 p-1">
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-1 bottom-1 w-[calc(50%-0.25rem)] rounded-full bg-neutral-600 transition-[left] duration-200 ease-out",
          isDark ? "left-1" : "left-[calc(50%+0.125rem)]",
        )}
      />
      <button
        type="button"
        aria-pressed={isDark}
        className="relative z-10 flex flex-1 items-center justify-center rounded-full"
        onClick={onSelectDark}
      >
        <Moon fill="currentColor" className="text-white" />
        <span className="sr-only">Dark mode</span>
      </button>
      <button
        type="button"
        aria-pressed={!isDark}
        className="relative z-10 flex flex-1 items-center justify-center rounded-full"
        onClick={onSelectLight}
      >
        <Sun fill="currentColor" className="text-white" />
        <span className="sr-only">Light mode</span>
      </button>
    </div>
  );
}
