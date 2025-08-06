
"use client";

import * as React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const solutionsData = {
  lifeCoach: {
    title: "Life Coach / Influencer",
    icon: "📣",
    solutions: [
      {
        title: "Automate Scheduling",
        description:
          "We build a 'Zero-Admin' Client Management System to automate everything from scheduling and invoicing to contract signing, creating a seamless client experience.",
      },
      {
        title: "Repurpose Content",
        description:
          "Our Al Content Repurposing Engine turns one piece of your core content into a month's worth of social media posts and ideas, saving you from burnout.",
      },
      {
        title: "Generate Leads 24/7",
        description:
          "We design an Automated Client Acquisition Funnel that creates a predictable stream of leads 24/7, nurturing prospects so you can focus on coaching.",
      },
    ],
  },
  landscaping: {
    title: "Landscaping Company",
    icon: "🌳",
    solutions: [
      {
        title: "Optimize Routes",
        description:
          "We implement an Al-Powered Route Optimization system that acts like a perfect dispatcher, creating the most efficient daily routes to fit in more jobs per day.",
      },
      {
        title: "Track Job Profitability",
        description:
          "We build a Real-Time Job Costing platform using mobile apps for your crew to track time and materials, so you can see instantly which jobs are profitable.",
      },
      {
        title: "Close High-Value Projects",
        description:
          "We equip your sales team with Al-powered design tools that can generate a stunning landscape mockup of a client's yard in minutes, helping you close more deals.",
      },
    ],
  },
  localRetail: {
    title: "Local Retail",
    icon: "🛍️",
    solutions: [
      {
        title: "Optimize Inventory",
        description:
          "We implement an Al-powered inventory system that analyzes sales data to prevent stockouts of bestsellers and flag dead stock, freeing up your cash.",
      },
      {
        title: "Automate Local Marketing",
        description:
          "Our Automated Local Marketing Engine turns one-time buyers into loyal regulars by sending personalized offers, like 'Happy Birthday' discounts, automatically.",
      },
      {
        title: "Streamline Back-Office Tasks",
        description:
          "We provide Al-Powered Back-Office Automation to handle financial data entry and reporting, plus use Al to generate social media content in minutes, not hours.",
      },
    ],
  },
  yachtServices: {
    title: "Yacht Services",
    icon: "🛥️",
    solutions: [
      {
        title: "Automate Charter Bookings",
        description:
          "We implement an Al-Powered Charter Booking Engine with a 24/7 chatbot to handle inquiries, provide instant pricing, and check availability, capturing leads even while you sleep.",
      },
      {
        title: "Predict Mechanical Failures",
        description:
          "Our Predictive Maintenance Platform analyzes engine data to schedule service *before* a failure occurs, maximizing vessel uptime and enhancing safety.",
      },
      {
        title: "Unify Crew Communication",
        description:
          "We replace chaotic text chains with a Unified Mobile Workforce App, centralizing all job info, notes, and photos into one platform for improved accuracy and profitability.",
      },
    ],
  },
  consumerBrand: {
    title: "Small Consumer Brand",
    icon: "📦",
    solutions: [
      {
        title: "Automate Content Creation",
        description:
          "We set up an Al-Powered Content Engine that learns your brand's voice and generates a week's worth of high-quality social media posts and emails in minutes.",
      },
      {
        title: "Recover Abandoned Carts",
        description:
          "Our Automated Customer Journey system recovers 10-15% of abandoned carts using Al-driven email sequences and personalized product recommendations to re-engage customers.",
      },
      {
        title: "Provide 24/7 Customer Service",
        description:
          "We implement an Al Customer Service Chatbot on your site to automate responses to up to 80% of common queries like 'Where is my order?', improving customer satisfaction instantly.",
      },
    ],
  },
};

type IndustryKey = keyof typeof solutionsData;

export function SolutionFinder() {
  const [selectedIndustry, setSelectedIndustry] =
    React.useState<IndustryKey | null>(null);
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <section className="bg-background py-20 md:py-28">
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
        </div>
      </section>
    );
  }

  const solutions = selectedIndustry
    ? solutionsData[selectedIndustry].solutions
    : [];

  return (
    <section className="bg-background py-20 md:py-28">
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
                {Object.keys(solutionsData).map((key) => {
                const industry = solutionsData[key as IndustryKey];
                const isSelected = selectedIndustry === key;
                return (
                    <button
                    key={key}
                    onClick={() => setSelectedIndustry(key as IndustryKey)}
                    className={cn(
                        "flex-shrink-0 px-5 py-3 rounded-full text-sm font-medium transition-colors duration-200 ease-in-out whitespace-nowrap",
                        isSelected
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "bg-card text-card-foreground border border-border hover:bg-muted"
                    )}
                    >
                    <span className="mr-2">{industry.icon}</span>
                    {industry.title}
                    </button>
                );
                })}
            </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            {selectedIndustry ? (
                solutions.map((solution, index) => (
                    <Card key={index} className="bg-card flex flex-col">
                        <CardHeader>
                            <CardTitle className="font-headline text-xl">{solution.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-muted-foreground">{solution.description}</p>
                        </CardContent>
                    </Card>
                ))
            ) : (
                <div className="md:col-span-3 text-center bg-card p-12 rounded-lg">
                    <h3 className="font-headline text-2xl font-bold">Select an Industry Above</h3>
                    <p className="text-muted-foreground mt-2">Your tailored AI solutions will be displayed here.</p>
                </div>
            )}
        </div>
      </div>
    </section>
  );
}
