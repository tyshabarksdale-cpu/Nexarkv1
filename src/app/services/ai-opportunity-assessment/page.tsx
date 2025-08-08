
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Lightbulb, BarChart, Users, Target } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ButtonCta } from "@/components/ui/button-shiny";

const assessmentProcess = [
  {
    title: "Discovery Workshop",
    description: "We collaborate with your stakeholders to understand your business goals, challenges, and existing infrastructure.",
    icon: <Users className="h-8 w-8 text-primary" />,
  },
  {
    title: "Data & Process Analysis",
    description: "Our team analyzes your data sources and current workflows to identify potential areas for AI-driven improvements.",
    icon: <BarChart className="h-8 w-8 text-primary" />,
  },
  {
    title: "Use Case Prioritization",
    description: "We identify and score potential AI use cases based on impact, feasibility, and alignment with your strategic objectives.",
    icon: <Target className="h-8 w-8 text-primary" />,
  },
  {
    title: "Strategic Roadmap",
    description: "You receive a comprehensive report and a clear, actionable roadmap for implementing the highest-value AI solutions.",
    icon: <Lightbulb className="h-8 w-8 text-primary" />,
  },
];

const deliverables = [
  "A prioritized list of AI opportunities",
  "High-level solution architecture for top use cases",
  "Estimated ROI and business impact analysis",
  "Data readiness assessment",
  "A phased implementation roadmap",
];

export default function AIOpportunityAssessmentPage() {
  return (
    <>
      <section className="bg-background py-20 md:py-28">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="font-headline text-4xl md:text-5xl font-bold">
              AI Opportunity Assessment
            </h1>
            <p className="text-lg text-muted-foreground">
              Uncover the hidden potential within your business. Our AI Opportunity Assessment provides a clear, strategic path to leveraging AI for maximum impact and competitive advantage.
            </p>
            <div className="pt-2">
              <Link href="/contact">
                <ButtonCta label="Start Your Assessment" />
              </Link>
            </div>
          </div>
          <div>
            <Image
              src="https://firebasestorage.googleapis.com/v0/b/nexarkv1.firebasestorage.app/o/Ai%20opportunity%20assessment.jpg?alt=media&token=3a8d024e-2f1e-4e77-a388-a22028092232"
              data-ai-hint="business meeting"
              alt="Team collaborating on a project"
              width={600}
              height={450}
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Assessment Process</h2>
            <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
              A systematic approach to discovering and validating AI potential.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {assessmentProcess.map((step, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300 bg-background">
                <CardHeader>
                  <div className="flex justify-center mb-4">{step.icon}</div>
                  <CardTitle className="font-headline text-xl">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-10 md:py-14">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-headline text-3xl font-bold mb-6 text-center">Key Deliverables</h2>
              <ul className="space-y-4">
                {deliverables.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-card p-8 rounded-lg">
                <h3 className="font-headline text-2xl font-bold mb-4 text-center">Ready to Find Your AI Advantage?</h3>
                <p className="text-muted-foreground mb-6 text-center">
                    Our assessment is the first step towards transforming your business with AI. Let's build your future, together.
                </p>
                <a href="https://calendly.com/your-link" target="_blank" rel="noopener noreferrer" className="w-full">
                    <ButtonCta label="Book a Free Discovery Call" className="w-full" />
                </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
