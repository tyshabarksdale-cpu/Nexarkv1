
"use client";

import * as React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ButtonCta } from "./ui/button-shiny";

const solutionsData = {
    lifeCoach: {
        title: "Life Coach & Influencer",
        icon: "📣",
        solutions: [
            {
                title: "Automated Client Funnel",
                description: "Automatically capture and nurture leads to fill your client pipeline."
            },
            {
                title: "'Zero-Admin' Client Management",
                description: "Automate your scheduling, contracts, and invoicing to save hours every week."
            },
            {
                title: "AI Content Co-Pilot",
                description: "Turn one core idea into an entire month's worth of social media content."
            }
        ]
    },
    itDepartment: {
        title: "IT Department",
        icon: "💻",
        solutions: [
            {
                title: "AI Helpdesk Triage",
                description: "Automate IT ticket categorization and resolve common issues with an AI-powered chatbot."
            },
            {
                title: "Automated System Monitoring",
                description: "Use AI to monitor system health 24/7, predict failures, and automate alert responses."
            },
            {
                title: "Zero-Touch User Provisioning",
                description: "Automatically set up new user accounts and permissions across all required systems."
            }
        ]
    },
    administrative: {
        title: "Administrative",
        icon: "📎",
        solutions: [
            {
                title: "Intelligent Document Processing",
                description: "Use AI to automatically extract data from invoices and forms, eliminating manual data entry."
            },
            {
                title: "AI Meeting Scheduler",
                description: "Deploy an AI assistant to find available times and book meetings across multiple calendars."
            },
            {
                title: "Automated Report Generation",
                description: "Automatically pull data from various sources to compile and distribute weekly or monthly reports."
            }
        ]
    },
    lawFirm: {
        title: "Law Firm",
        icon: "⚖️",
        solutions: [
            {
                title: "AI-Powered Document Review",
                description: "Analyze thousands of legal documents for e-discovery in a fraction of the time."
            },
            {
                title: "Intelligent Legal Research",
                description: "Leverage AI assistants to find relevant case law and legal precedents instantly."
            },
            {
                title: "Automated Case Management",
                description: "Streamline client intake, scheduling, and billing to reduce non-billable hours."
            }
        ]
    },
    consumerBrand: {
        title: "Small Consumer Brand",
        icon: "📦",
        solutions: [
            {
                title: "AI-Powered Content Engine",
                description: "Generate on-brand social media posts and product descriptions in minutes."
            },
            {
                title: "Automated E-commerce Journey",
                description: "Automatically recover abandoned shopping carts with personalized follow-up emails."
            },
            {
                title: "24/7 AI Customer Service",
                description: "Deploy a chatbot on your website to instantly answer common customer questions."
            }
        ]
    },
    yachtServices: {
        title: "Yacht Services",
        icon: "🛥️",
        solutions: [
            {
                title: "Smart Charter Management Hub",
                description: "Use a 24/7 AI chatbot for bookings and automate charter agreements and payments."
            },
            {
                title: "Predictive Maintenance Platform",
                description: "Schedule service *before* critical failures occur to maximize vessel uptime and safety."
            },
            {
                title: "Unified Mobile Crew Communication",
                description: "Manage work orders, parts, and client updates from a single mobile app."
            }
        ]
    },
    localRetail: {
        title: "Local Retail",
        icon: "🛍️",
        solutions: [
            {
                title: "AI-Powered Inventory Management",
                description: "Prevent stockouts of bestsellers and clear out dead stock to free up your cash."
            },
            {
                title: "Automated Local Marketing",
                description: "Send automatic 'Happy Birthday' or 'We Miss You' offers to create loyal customers."
            },
            {
                title: "Back-Office Automation",
                description: "Automate bookkeeping and instantly generate content for social media and emails."
            }
        ]
    },
    landscaping: {
        title: "Landscaping Company",
        icon: "🌳",
        solutions: [
            {
                title: "AI-Powered Route Optimization",
                description: "Create smarter routes to cut fuel costs and complete more jobs daily."
            },
            {
                title: "Real-Time Job Costing",
                description: "Use a simple app to track job costs and know which clients are most profitable."
            },
            {
                title: "AI-Powered Sales Tools",
                description: "Generate stunning landscape design mockups in minutes to close bigger projects."
            }
        ]
    },
};

type IndustryKey = keyof typeof solutionsData;

export function SolutionFinder() {
  const [selectedIndustry, setSelectedIndustry] =
    React.useState<IndustryKey | null>(null);

  const solutions = selectedIndustry
    ? solutionsData[selectedIndustry].solutions
    : [];

  return (
    <section className="bg-background pt-20 pb-10 md:pt-28 md:pb-14">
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
        <div className="mt-16 text-center">
          <a href="https://calendly.com/your-link" target="_blank" rel="noopener noreferrer">
            <ButtonCta label="Book a Free Discovery Call" />
          </a>
        </div>
      </div>
    </section>
  );
}
