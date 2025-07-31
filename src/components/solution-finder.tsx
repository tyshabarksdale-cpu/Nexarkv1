
"use client";

import * as React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

const solutionsData = {
  teacher: {
    painPoints: [
      {
        value: "managing-time",
        label: "Managing Classroom Time",
        solution: "Our automated lesson planner helps organize your schedule efficiently.",
      },
      {
        value: "engaging-students",
        label: "Engaging Students",
        solution: "We provide interactive digital tools to capture student attention.",
      },
      {
        value: "parent-communication",
        label: "Parent Communication",
        solution: "Use our streamlined portal for easy parent-teacher communication.",
      },
    ],
  },
  developer: {
    painPoints: [
      {
        value: "debugging",
        label: "Debugging Code",
        solution: "Our AI-powered debugger identifies errors 50% faster.",
      },
      {
        value: "keeping-up",
        label: "Keeping Up with Tech",
        solution: "Subscribe to our weekly digest on emerging technologies.",
      },
      {
        value: "project-management",
        label: "Project Management",
        solution: "Our platform integrates with Git to track progress and deadlines seamlessly.",
      },
    ],
  },
  marketer: {
    painPoints: [
      {
        value: "generating-leads",
        label: "Generating Leads",
        solution: "Our analytics tool identifies high-quality lead sources.",
      },
      {
        value: "measuring-roi",
        label: "Measuring ROI",
        solution: "We provide a custom dashboard to track campaign return on investment.",
      },
      {
        value: "content-creation",
        label: "Content Creation",
        solution: "Use our AI writer to generate blog posts and social media content.",
      },
    ],
  },
  lifeCoach: {
    painPoints: [
      {
        value: "content-creation",
        label: "Creating Inspiring Content",
        solution: "Our AI can help draft motivational posts, video scripts, and course materials tailored to your audience.",
      },
      {
        value: "audience-engagement",
        label: "Engaging with Your Community",
        solution: "Use our AI-powered tools to analyze comments and messages to identify key themes and automate responses.",
      },
      {
        value: "scheduling-clients",
        label: "Scheduling and Client Management",
        solution: "Our intelligent scheduling system automates bookings and sends personalized reminders to your clients.",
      },
    ],
  },
  landscaping: {
    painPoints: [
      {
        value: "job-quoting",
        label: "Quoting Jobs Accurately",
        solution: "Upload property photos and dimensions to get AI-assisted quotes that account for materials, labor, and complexity.",
      },
      {
        value: "route-optimization",
        label: "Optimizing Crew Routes",
        solution: "Our AI algorithm plans the most efficient daily routes for your crews, saving fuel and time.",
      },
      {
        value: "seasonal-planning",
        label: "Seasonal Service Planning",
        solution: "Get AI-driven predictions for service demand (e.g., aeration, cleanup) based on weather patterns and historical data.",
      },
    ],
  },
  localRetail: {
    painPoints: [
      {
        value: "inventory-management",
        label: "Managing Inventory",
        solution: "Our AI system analyzes sales data to predict demand, suggest reorder points, and minimize overstock.",
      },
      {
        value: "local-marketing",
        label: "Effective Local Marketing",
        solution: "Use our tools to generate targeted social media ads and email campaigns for customers in your area.",
      },
      {
        value: "customer-loyalty",
        label: "Building Customer Loyalty",
        solution: "We can help you set up an AI-powered loyalty program that offers personalized rewards and recommendations.",
      },
    ],
  },
  yachtServices: {
    painPoints: [
      {
        value: "maintenance-scheduling",
        label: "Predictive Maintenance Scheduling",
        solution: "Our AI analyzes engine data and usage patterns to predict maintenance needs before issues arise, ensuring vessel readiness.",
      },
      {
        value: "charter-booking",
        label: "Optimizing Charter Bookings",
        solution: "Our AI-powered system manages inquiries, automates booking confirmations, and suggests dynamic pricing for charters.",
      },
      {
        value: "crew-management",
        label: "Streamlining Crew Management",
        solution: "Use our platform to manage crew certifications, schedules, and payroll with AI-assisted compliance checks.",
      },
    ],
  },
  consumerBrand: {
    painPoints: [
      {
        value: "customer-feedback",
        label: "Analyzing Customer Feedback",
        solution: "Our AI tools process reviews and social media comments to provide actionable insights on product sentiment and feature requests.",
      },
      {
        value: "supply-chain",
        label: "Optimizing Supply Chain",
        solution: "We use AI to forecast demand, manage supplier relationships, and identify potential disruptions in your supply chain.",
      },
      {
        value: "personalized-marketing",
        label: "Personalized Marketing at Scale",
        solution: "Our platform helps you create personalized email and ad campaigns based on customer behavior and purchase history.",
      },
    ],
  },
};

type PainPoint = {
  value: string;
  label: string;
  solution: string;
};

export function SolutionFinder() {
  const [selectedCareer, setSelectedCareer] = React.useState("");
  const [selectedPainPoint, setSelectedPainPoint] = React.useState("");
  const [painPoints, setPainPoints] = React.useState<PainPoint[]>([]);
  const [solution, setSolution] = React.useState("Your solution will appear here.");
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleCareerChange = (value: string) => {
    setSelectedCareer(value);
    setSelectedPainPoint("");
    if (value && solutionsData[value as keyof typeof solutionsData]) {
      setPainPoints(solutionsData[value as keyof typeof solutionsData].painPoints);
      setSolution("Please select a pain point.");
    } else {
      setPainPoints([]);
      setSolution("Your solution will appear here.");
    }
  };

  const handlePainPointChange = (value: string) => {
    setSelectedPainPoint(value);
    const painPoint = painPoints.find((p) => p.value === value);
    if (painPoint) {
      setSolution(painPoint.solution);
    } else {
      setSolution("Please select a pain point.");
    }
  };

  if (!isMounted) {
    return null;
  }

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            Find Your Solution
          </h2>
          <p className="text-lg text-muted-foreground mt-2">
            Select your role and challenge to see how AI can help.
          </p>
        </div>
        <Card className="bg-card p-6 md:p-8">
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="space-y-6">
              <div className="grid gap-2">
                <Label htmlFor="career-select" className="font-semibold">
                  1. Choose Your Career/Industry:
                </Label>
                <Select
                  onValueChange={handleCareerChange}
                  value={selectedCareer}
                >
                  <SelectTrigger id="career-select">
                    <SelectValue placeholder="--Please choose an option--" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="teacher">Teacher</SelectItem>
                    <SelectItem value="developer">Web Developer</SelectItem>
                    <SelectItem value="marketer">Marketer</SelectItem>
                    <SelectItem value="lifeCoach">Life Coach / Influencer</SelectItem>
                    <SelectItem value="landscaping">Landscaping Company</SelectItem>
                    <SelectItem value="localRetail">Local Retail</SelectItem>
                    <SelectItem value="yachtServices">Yacht Services</SelectItem>
                    <SelectItem value="consumerBrand">Small Consumer Brand</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="pain-point-select" className="font-semibold">
                  2. Select a Pain Point:
                </Label>
                <Select
                  onValueChange={handlePainPointChange}
                  value={selectedPainPoint}
                  disabled={!selectedCareer}
                >
                  <SelectTrigger id="pain-point-select">
                    <SelectValue placeholder={!selectedCareer ? "--First, choose an option--" : "--Select a pain point--"} />
                  </SelectTrigger>
                  <SelectContent>
                    {painPoints.map((point) => (
                      <SelectItem key={point.value} value={point.value}>
                        {point.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="bg-background rounded-lg p-6 min-h-[160px] flex flex-col justify-center">
              <h3 className="font-headline text-xl font-bold mb-2 text-primary">
                Our Solution:
              </h3>
              <p className="text-muted-foreground">{solution}</p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
