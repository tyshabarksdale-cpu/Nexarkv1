
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Bot, Rocket, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ButtonCta } from "@/components/ui/button-shiny";

const phases = [
  {
    phase: 1,
    title: "Discovery & Strategy",
    description: "We start by understanding your goals and identifying the highest-impact AI opportunities through our comprehensive assessment.",
    icon: <Search className="h-8 w-8 text-primary" />,
  },
  {
    phase: 2,
    title: "System Design & Validation",
    description: "We translate your AI vision into a powerful blueprint, designing the essential architecture and workflows to achieve your goals.",
    icon: <Bot className="h-8 w-8 text-primary" />,
  },
  {
    phase: 3,
    title: "Implementation & Integration",
    description: "Our team develops the full-scale AI solution and seamlessly integrates it into your existing workflows and systems.",
    icon: <Rocket className="h-8 w-8 text-primary" />,
  },
  {
    phase: 4,
    title: "Monitoring & Optimization",
    description: "We continuously monitor the AI model's performance, providing ongoing support and optimization to ensure long-term success.",
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
  },
];

export default function FourPhaseModelPage() {
  return (
    <>
      <section className="bg-background py-20 md:py-28">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Image
              src="https://firebasestorage.googleapis.com/v0/b/nexarkv1.firebasestorage.app/o/4%20phase%20model.PNG?alt=media&token=1207d868-0d76-47a8-80d7-3a70666dc14d"
              data-ai-hint="team working"
              alt="A team planning a project on a whiteboard"
              width={600}
              height={450}
              className="rounded-lg shadow-xl"
            />
          </div>
          <div className="space-y-6">
            <h1 className="font-headline text-4xl md:text-5xl font-bold">
              Our 4-Phase Project Model
            </h1>
            <p className="text-lg text-muted-foreground">
              From idea to impact, our proven 4-phase methodology ensures your AI projects are delivered on time, within budget, and with measurable results. We turn complex AI ambitions into tangible business outcomes.
            </p>
            <div className="pt-2">
              <Link href="/contact">
                <ButtonCta label="Discuss Your Project" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">A Proven Path to AI Success</h2>
            <p className="text-lg text-muted-foreground mt-2 max-w-3xl mx-auto">
              Our structured approach minimizes risk and maximizes ROI, providing transparency and control at every step of your AI journey.
            </p>
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2"></div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {phases.map((phase) => (
                <div key={phase.phase} className="relative">
                  <Card className="text-center h-full hover:shadow-lg transition-shadow duration-300 bg-background">
                    <CardHeader>
                      <div className="flex justify-center mb-4">
                        <div className="bg-card rounded-full p-3 border-2 border-primary">
                          {phase.icon}
                        </div>
                      </div>
                      <div className="text-primary font-bold">Phase {phase.phase}</div>
                      <CardTitle className="font-headline text-xl">{phase.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{phase.description}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background pt-10 md:pt-14 pb-20 md:pb-28">
        <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Ready to Start Your AI Project?</h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              Let our structured process guide you from concept to a fully deployed AI solution.
            </p>
            <div className="mt-8">
              <a href="https://calendly.com/your-link" target="_blank" rel="noopener noreferrer">
                <ButtonCta label="Schedule a Discovery Call" />
              </a>
            </div>
          </div>
      </section>
    </>
  );
}
