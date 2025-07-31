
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
        value: "grading",
        label: "Time-consuming grading",
        solution: "Automated AI grading assistant to provide instant feedback on assignments, saving hours of manual work.",
      },
      {
        value: "personalization",
        label: "Lack of personalized learning",
        solution: "AI-powered platform that adapts to each student's pace, offering tailored exercises and content.",
      },
    ],
  },
  developer: {
    painPoints: [
      {
        value: "debugging",
        label: "Repetitive debugging",
        solution: "An intelligent code analysis tool that identifies potential bugs and suggests fixes before they become problems.",
      },
      {
        value: "documentation",
        label: "Tedious documentation writing",
        solution: "AI that automatically generates clear and comprehensive documentation from your codebase.",
      },
    ],
  },
  marketer: {
    painPoints: [
      {
        value: "content",
        label: "Struggling with content creation",
        solution: "A generative AI that helps brainstorm ideas, write copy, and create images for your marketing campaigns.",
      },
      {
        value: "analytics",
        label: "Analyzing campaign data",
        solution: "An AI-driven dashboard that turns complex data into actionable insights and predictive analytics.",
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
                  1. Choose Your Career:
                </Label>
                <Select
                  onValueChange={handleCareerChange}
                  value={selectedCareer}
                >
                  <SelectTrigger id="career-select">
                    <SelectValue placeholder="--Please choose a career--" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="teacher">Teacher</SelectItem>
                    <SelectItem value="developer">Web Developer</SelectItem>
                    <SelectItem value="marketer">Marketer</SelectItem>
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
                    <SelectValue placeholder={!selectedCareer ? "--First, choose a career--" : "--Select a pain point--"} />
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
