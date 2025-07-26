"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, ChevronDown, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "../logo";

const navLinks = [
  { href: "/", label: "Home" },
  {
    label: "Services",
    isDropdown: true,
    items: [
      { href: "/services/ai-opportunity-assessment", label: "AI Opportunity Assessment" },
      { href: "/services/4-phase-project-model", label: "4-Phase Project Model" },
    ],
  },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const isLinkActive = (href: string) => pathname === href;

  const NavLink = ({ href, label }: { href: string, label: string }) => (
    <Link
      href={href}
      className={cn(
        "text-sm font-medium transition-colors hover:text-primary",
        isLinkActive(href) ? "text-primary" : "text-muted-foreground"
      )}
    >
      {label}
    </Link>
  );

  const DesktopNav = () => (
    <nav className="hidden md:flex items-center gap-6">
      {navLinks.map((link) =>
        link.isDropdown ? (
          <DropdownMenu key={link.label}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary">
                {link.label}
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {link.items?.map((item) => (
                <DropdownMenuItem key={item.label} asChild>
                  <Link href={item.href}>{item.label}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <NavLink key={link.label} href={link.href!} label={link.label} />
        )
      )}
    </nav>
  );

  const MobileNav = () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle navigation menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left">
        <div className="p-4">
          <Logo />
          <nav className="mt-8 flex flex-col gap-4">
            {navLinks.map((link) => (
              <div key={link.label}>
                {link.isDropdown ? (
                  <>
                    <h3 className="font-semibold">{link.label}</h3>
                    <div className="flex flex-col gap-2 mt-2 pl-4 border-l">
                      {link.items?.map(item => <NavLink key={item.label} href={item.href} label={item.label} />)}
                    </div>
                  </>
                ) : (
                  <NavLink href={link.href!} label={link.label} />
                )}
              </div>
            ))}
          </nav>
        </div>
      </SheetContent>
    </Sheet>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <Logo />
        <DesktopNav />
        <div className="flex items-center gap-2">
            <Button asChild className="hidden md:inline-flex bg-primary hover:bg-primary/90 text-primary-foreground">
              <a href="https://calendly.com/your-link" target="_blank" rel="noopener noreferrer">Book a Call</a>
            </Button>
            <MobileNav />
        </div>
      </div>
    </header>
  );
}
