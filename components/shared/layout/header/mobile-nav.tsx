import Link from "next/link";
import { NAV_ITEMS } from "@/lib";
import { Button } from "../../ui/button";

type MobileNavProps = Readonly<{
  menuId: string;
  closeMobileMenu: () => void;
}>;

export function MobileNav({ menuId, closeMobileMenu }: MobileNavProps) {
  return (
    <>
      <button
        type="button"
        aria-label="Close menu"
        className="fixed inset-0 z-40 cursor-default border-0 bg-black/55 p-0 lg:hidden"
        onClick={closeMobileMenu}
      />
      <div
        id={menuId}
        className="fixed inset-x-0 top-[calc(3.5rem+40px)] z-50 flex max-h-[min(70vh,calc(100dvh-4rem))] flex-col overflow-y-auto border-t border-white/10 bg-black px-4 py-6 shadow-xl sm:px-6 lg:hidden"
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-lg px-3 py-3 text-[15px] font-medium text-neutral-300 transition-colors hover:bg-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
                  onClick={closeMobileMenu}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-6 border-t border-white/10 pt-6">
          <Button
            type="button"
            variant="primary"
            className="w-full border-0 bg-primary-500 py-3 text-[15px] font-semibold text-white shadow-none hover:bg-primary-600 active:bg-primary-700"
            onClick={closeMobileMenu}
          >
            Enroll now
          </Button>
        </div>
      </div>
    </>
  );
}
