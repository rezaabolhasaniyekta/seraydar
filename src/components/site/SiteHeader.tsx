import { Link } from "@tanstack/react-router";
import { Menu, UserRound } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navItems, site } from "@/lib/site";

import { LogoMark } from "./Logo";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <LogoMark className="size-10 shrink-0" />
          <span className="truncate text-base font-bold text-foreground sm:text-lg">{site.name}</span>
        </Link>

        <nav aria-label="منوی اصلی" className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground data-[status=active]:font-semibold"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button asChild variant="ghost" className="hidden xl:inline-flex">
            <Link to="/login">
              <UserRound />
              ورود مشتریان
            </Link>
          </Button>
          <Button asChild className="hidden h-10 px-5 sm:inline-flex">
            <Link to="/request">درخواست مشاوره</Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon-lg" className="xl:hidden" aria-label="باز کردن منو">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm">
              <SheetHeader>
                <SheetTitle className="text-right">{site.name}</SheetTitle>
                <SheetDescription className="sr-only">منوی صفحات سایت</SheetDescription>
              </SheetHeader>
              <nav aria-label="منوی موبایل" className="flex flex-col gap-1 px-4">
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    activeOptions={{ exact: item.to === "/" }}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-accent data-[status=active]:bg-accent"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-accent data-[status=active]:bg-accent"
                >
                  ورود مشتریان
                </Link>
                <Button asChild size="xl" className="mt-4">
                  <Link to="/request" onClick={() => setOpen(false)}>
                    درخواست مشاوره
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
