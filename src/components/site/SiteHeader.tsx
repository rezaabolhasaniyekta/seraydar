import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { mainNav, moreNav, site } from "@/lib/site";

import { LogoMark } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const desktopLink =
  "rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground data-[status=active]:bg-accent data-[status=active]:font-semibold data-[status=active]:text-foreground";
const mobileLink =
  "rounded-lg px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-accent data-[status=active]:bg-accent";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-20">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <LogoMark className="size-10 shrink-0" />
          <span className="truncate text-base font-bold text-foreground sm:text-lg">
            <span className="lg:hidden xl:inline">{site.name}</span>
            <span className="hidden lg:inline xl:hidden">{site.shortName}</span>
          </span>
        </Link>

        <nav aria-label="منوی اصلی" className="hidden items-center gap-0.5 lg:flex">
          {mainNav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className={desktopLink}
            >
              {item.label}
            </Link>
          ))}
          <DropdownMenu dir="rtl">
            <DropdownMenuTrigger className={`${desktopLink} inline-flex cursor-pointer items-center gap-1 outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50 data-[state=open]:bg-accent data-[state=open]:text-foreground`}>
              بیشتر
              <ChevronDown className="size-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-44 rounded-xl p-1.5">
              {moreNav.map((item) => (
                <DropdownMenuItem key={item.to} asChild className="cursor-pointer rounded-lg px-3 py-2.5 text-sm font-medium">
                  <Link to={item.to}>{item.label}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <ThemeToggle />
          <Button asChild className="hidden h-10 rounded-full px-5 shadow-soft sm:inline-flex">
            <Link to="/request">درخواست مشاوره</Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon-lg" className="lg:hidden" aria-label="باز کردن منو">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm">
              <SheetHeader>
                <SheetTitle className="text-right">{site.name}</SheetTitle>
                <SheetDescription className="sr-only">منوی صفحات سایت</SheetDescription>
              </SheetHeader>
              <nav aria-label="منوی موبایل" className="flex flex-col gap-1 px-4">
                {mainNav.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    activeOptions={{ exact: item.to === "/" }}
                    onClick={() => setOpen(false)}
                    className={mobileLink}
                  >
                    {item.label}
                  </Link>
                ))}
                <p className="mt-3 px-3 text-xs font-semibold text-muted-foreground">بیشتر</p>
                {moreNav.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className={mobileLink}
                  >
                    {item.label}
                  </Link>
                ))}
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
