import { Rocket } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Nexark AI Navigator Home">
      <Rocket className="h-7 w-7 text-primary" />
      <span className="text-xl font-bold font-headline text-gray-900 dark:text-white">
        Nexark AI
      </span>
    </Link>
  );
}
