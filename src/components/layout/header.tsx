
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "../logo";
import React from "react";
import { ButtonCta } from "../ui/button-shiny";
import { ChatbotLoader } from "./chatbot-loader";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  {
    label: "Services",
    isDropdown: true,
    items: [
      { href: "/services/ai-opportunity-assessment", label: "AI Opportunity Assessment" },
      { href: "/services/4-phase-project-model", label: "4-Phase Project Model" },
    ],
  },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact Us" },
];

export function Header() {
  const pathname = usePathname();
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);

  const isLinkActive = (href: string) => {
    if (href === "/") {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };
  
  const NavLink = ({ href, label, className }: { href: string, label: string, className?: string }) => (
    <Link
      href={href}
      onClick={() => setIsSheetOpen(false)}
      className={cn(
        "text-sm font-medium transition-colors hover:text-primary",
        isLinkActive(href) ? "text-primary" : "text-muted-foreground",
        className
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
              <Button variant="ghost" className={cn("flex items-center gap-1 text-sm font-medium hover:text-primary focus:bg-transparent focus:text-primary", 
                link.items?.some(item => isLinkActive(item.href)) ? 'text-primary' : 'text-muted-foreground'
              )}>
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
    <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle navigation menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle className="sr-only">Main Menu</SheetTitle>
        </SheetHeader>
        <div className="p-4">
          <Logo />
          <nav className="mt-8 flex flex-col gap-4">
            {navLinks.map((link) => (
              <div key={link.label}>
                {link.isDropdown ? (
                  <>
                    <h3 className={cn("font-semibold text-lg", link.items?.some(item => isLinkActive(item.href)) ? 'text-primary' : '')}>{link.label}</h3>
                    <div className="flex flex-col gap-2 mt-2 pl-4 border-l">
                      {link.items?.map(item => <NavLink key={item.label} href={item.href} label={item.label} />)}
                    </div>
                  </>
                ) : (
                   <NavLink href={link.href!} label={link.label} className={cn("font-semibold text-lg", isLinkActive(link.href!) ? 'text-primary' : 'text-foreground')} />
                )}
              </div>
            ))}
             <div className="mt-4">
              <a href="https://calendly.com/your-link" target="_blank" rel="noopener noreferrer" className="w-full">
                <ButtonCta className="w-full" />
              </a>
            </div>
          </nav>
        </div>
      </SheetContent>
    </Sheet>
  );

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 flex h-16 items-center justify-between">
          <Logo />
          <DesktopNav />
          <div className="flex items-center gap-2">
              <a href="https://calendly.com/your-link" target="_blank" rel="noopener noreferrer" className="hidden md:inline-flex">
                <ButtonCta />
              </a>
              <MobileNav />
          </div>
        </div>
      </header>
      <ChatbotLoader />
    </>
  );
}
