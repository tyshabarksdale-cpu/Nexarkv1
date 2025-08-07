
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight, ClipboardCheck, Lightbulb } from "lucide-react";
import { ButtonCta } from "@/components/ui/button-shiny";
import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

const ParticleTextEffect = dynamic(() => import('@/components/ui/particle-text-effect').then(mod => mod.ParticleTextEffect), {
  ssr: false,
  loading: () => <div className="flex flex-col items-center justify-center pt-4 bg-black px-2"><Skeleton className="w-[1000px] h-[500px] max-w-full rounded-lg" /></div>
});

const SolutionFinder = dynamic(() => import('@/components/solution-finder').then(mod => mod.SolutionFinder), {
  ssr: false,
  loading: () => (
    <section className="bg-background py-20 md:pb-28">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            Solutions for Your Industry
          </h2>
          <p className="text-lg text-muted-foreground mt-2 max-w-3xl mx-auto">
            Select your industry to see how Nexark's practical AI can help you
            save time, reduce costs, and grow.
          </p>
        </div>
        <div className="flex overflow-x-auto pb-4 mb-12 industry-selector-container">
          <div className="flex space-x-2 px-4 sm:px-0">
              <Skeleton className="h-12 w-48 rounded-full" />
              <Skeleton className="h-12 w-48 rounded-full" />
              <Skeleton className="h-12 w-48 rounded-full" />
          </div>
        </div>
        <div className="md:col-span-3 text-center bg-card p-12 rounded-lg">
            <h3 className="font-headline text-2xl font-bold">Select an Industry Above</h3>
            <p className="text-muted-foreground mt-2">Your tailored AI solutions will be displayed here.</p>
        </div>
      </div>
    </section>
  )
});


const services = [
  {
    icon: <Lightbulb className="h-8 w-8 mb-4 text-primary" />,
    title: "AI Opportunity Assessment",
    description: "We identify and prioritize the most valuable AI use cases to drive growth and efficiency in your business.",
    link: "/services/ai-opportunity-assessment",
  },
  {
    icon: <ClipboardCheck className="h-8 w-8 mb-4 text-primary" />,
    title: "4-Phase Project Model",
    description: "Our structured approach ensures successful AI implementation from discovery to deployment and beyond.",
    link: "/services/4-phase-project-model",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        <ParticleTextEffect />

        <SolutionFinder />

        <section id="services" className="py-10 md:py-14 bg-card">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Core Services</h2>
              <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
                We provide end-to-end AI consulting to unlock your business's full potential.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {services.map((service) => (
                <Card key={service.title} className="text-center hover:shadow-lg transition-shadow duration-300 bg-background">
                  <CardHeader>
                    <div className="flex justify-center">{service.icon}</div>
                    <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{service.description}</p>
                    <Button variant="link" asChild className="text-primary">
                      <Link href={service.link}>
                        Discover More <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Ready to Unlock Your AI Potential?</h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              Let's discuss how Nexark can help you achieve your business objectives. Schedule a complimentary discovery call with our experts today.
            </p>
            <div className="mt-8 flex justify-center">
                <Link href="/contact">
                  <ButtonCta label="Get In Touch" />
                </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
