
import { Logo } from "../logo";
import Link from "next/link";
import { Instagram, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <Logo />
            <p className="text-muted-foreground">
              Your trusted partner in navigating the complexities of AI implementation.
            </p>
          </div>
          <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div className="space-y-8 sm:space-y-0">
              <div>
                <h3 className="font-semibold font-headline text-gray-900 dark:text-white">Services</h3>
                <ul className="mt-4 space-y-2">
                  <li><Link href="/services/ai-opportunity-assessment" className="text-muted-foreground hover:text-primary">AI Assessment</Link></li>
                  <li><Link href="/services/4-phase-project-model" className="text-muted-foreground hover:text-primary">4-Phase Model</Link></li>
                </ul>
              </div>
              <div className="sm:hidden">
                <h3 className="font-semibold font-headline text-gray-900 dark:text-white">Legal</h3>
                <ul className="mt-4 space-y-2">
                  <li><Link href="#" className="text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
                  <li><Link href="#" className="text-muted-foreground hover:text-primary">Terms of Service</Link></li>
                </ul>
              </div>
            </div>
            <div>
              <h3 className="font-semibold font-headline text-gray-900 dark:text-white">Company</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="/about" className="text-muted-foreground hover:text-primary">About Us</Link></li>
                <li><Link href="/blog" className="text-muted-foreground hover:text-primary">Blog</Link></li>
                <li><Link href="/faq" className="text-muted-foreground hover:text-primary">FAQs</Link></li>
                <li><Link href="/testimonials" className="text-muted-foreground hover:text-primary">Testimonials</Link></li>
                <li><Link href="/contact" className="text-muted-foreground hover:text-primary">Contact</Link></li>
              </ul>
            </div>
            <div className="hidden sm:block">
              <h3 className="font-semibold font-headline text-gray-900 dark:text-white">Legal</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="#" className="text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary">Terms of Service</Link></li>
              </ul>
            </div>
             <div>
              <h3 className="font-semibold font-headline text-gray-900 dark:text-white">Connect</h3>
              <div className="flex mt-4 space-x-4">
                <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary"><Linkedin /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter /></Link>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Nexark. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
