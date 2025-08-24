
'use client';

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

const ParticleTextEffect = dynamic(() => import('@/components/ui/particle-text-effect').then(mod => mod.ParticleTextEffect), {
  ssr: false,
  loading: () => <div className="flex flex-col items-center justify-center pt-4 bg-black px-2"><Skeleton className="w-[1000px] h-[500px] max-w-full rounded-lg" /></div>
});

const heroWords = [
    "Overwhelmed?",
    "Automate.",
    "Optimize.",
    "Grow.",
    "Simply.",
    "Nexark."
];

export function ParticleTextLoader() {
    return <ParticleTextEffect words={heroWords} />;
}
