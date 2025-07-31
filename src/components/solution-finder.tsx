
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
        value: "I spend hours on manual scheduling and onboarding.",
        label: "I spend hours on manual scheduling and onboarding.",
        solution: "We build a 'Zero-Admin' Client Management System to automate everything from scheduling and invoicing to contract signing, creating a seamless client experience.",
      },
      {
        value: "I'm on a 'content treadmill' and struggle to keep up.",
        label: "I'm on a 'content treadmill' and struggle to keep up.",
        solution: "Our Al Content Repurposing Engine turns one piece of your core content into a month's worth of social media posts and ideas, saving you from burnout.",
      },
      {
        value: "My marketing is inconsistent and I need more leads.",
        label: "My marketing is inconsistent and I need more leads.",
        solution: "We design an Automated Client Acquisition Funnel that creates a predictable stream of leads 24/7, nurturing prospects so you can focus on coaching.",
      },
    ],
  },
  landscaping: {
    painPoints: [
      {
        value: "My crew wastes too much time and fuel driving.",
        label: "My crew wastes too much time and fuel driving.",
        solution: "We implement an Al-Powered Route Optimization system that acts like a perfect dispatcher, creating the most efficient daily routes to fit in more jobs per day.",
      },
      {
        value: "I don't know if my jobs are actually profitable.",
        label: "I don't know if my jobs are actually profitable.",
        solution: "We build a Real-Time Job Costing platform using mobile apps for your crew to track time and materials, so you can see instantly which jobs are profitable and price future work with confidence.",
      },
      {
        value: "I struggle to close high-value design/build projects.",
        label: "I struggle to close high-value design/build projects.",
        solution: "We equip your sales team with Al-powered design tools that can generate a stunning landscape mockup of a client's yard in minutes, helping you close more deals.",
      },
    ],
  },
  localRetail: {
    painPoints: [
      {
        value: "My cash is tied up in inventory that doesn't sell.",
        label: "My cash is tied up in inventory that doesn't sell.",
        solution: "We implement an Al-powered inventory system that analyzes sales data to prevent stockouts of bestsellers and flag dead stock, freeing up your cash.",
      },
      {
        value: "I can't compete with the marketing of big box stores.",
        label: "I can't compete with the marketing of big box stores.",
        solution: "Our Automated Local Marketing Engine turns one-time buyers into loyal regulars by sending personalized offers, like 'Happy Birthday' discounts, automatically.",
      },
      {
        value: "My bookkeeping and admin tasks are overwhelming.",
        label: "My bookkeeping and admin tasks are overwhelming.",
        solution: "We provide Al-Powered Back-Office Automation to handle financial data entry and reporting, plus use Al to generate social media content in minutes, not hours.",
      },
    ],
  },
  yachtServices: {
    painPoints: [
      {
        value: "My quoting and booking process is manual and slow.",
        label: "My quoting and booking process is manual and slow.",
        solution: "We implement an Al-Powered Charter Booking Engine with a 24/7 chatbot to handle inquiries, provide instant pricing, and check availability, capturing leads even while you sleep.",
      },
      {
        value: "Unexpected mechanical failures cause costly downtime.",
        label: "Unexpected mechanical failures cause costly downtime.",
        solution: "Our Predictive Maintenance Platform analyzes engine data to schedule service *before* a failure occurs, maximizing vessel uptime and enhancing safety.",
      },
      {
        value: "Communication between my office and field crew is chaotic.",
        label: "Communication between my office and field crew is chaotic.",
        solution: "We replace chaotic text chains with a Unified Mobile Workforce App, centralizing all job info, notes, and photos into one platform for improved accuracy and profitability.",
      },
    ],
  },
  consumerBrand: {
    painPoints: [
      {
        value: "My marketing content creation is inconsistent and slow.",
        label: "My marketing content creation is inconsistent and slow.",
        solution: "We set up an Al-Powered Content Engine that learns your brand's voice and generates a week's worth of high-quality social media posts and emails in minutes.",
      },
      {
        value: "I lose sales from abandoned shopping carts.",
        label: "I lose sales from abandoned shopping carts.",
        solution: "Our Automated Customer Journey system recovers 10-15% of abandoned carts using Al-driven email sequences and personalized product recommendations to re-engage customers.",
      },
      {
        value: "I can't offer 24/7 customer service.",
        label: "I can't offer 24/7 customer service.",
        solution: "We implement an Al Customer Service Chatbot on your site to automate responses to up to 80% of common queries like 'Where is my order?', improving customer satisfaction instantly.",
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
