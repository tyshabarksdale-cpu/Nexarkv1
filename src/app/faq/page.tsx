
'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ButtonCta } from "@/components/ui/button-shiny";
import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";

const faqs = [
    {
        question: "What is an AI Opportunity Assessment?",
        answer: "Our AI Opportunity Assessment is a comprehensive analysis of your business to identify and prioritize the most valuable AI use cases. We evaluate your data, processes, and strategic goals to create a roadmap for successful AI implementation."
    },
    {
        question: "How does the 4-Phase Project Model work?",
        answer: "Our 4-Phase Project Model (Discovery, System Design, Implementation, and Optimization) provides a structured path from idea to a fully functional AI solution. This methodology minimizes risk, ensures transparency, and maximizes your return on investment."
    },
    {
        question: "What kind of businesses do you work with?",
        answer: "We work with businesses of all sizes across various industries. If you are looking to leverage AI to improve efficiency, drive innovation, or create a competitive advantage, we can help."
    },
    {
        question: "How long does an AI project typically take?",
        answer: "The timeline for an AI project varies depending on its complexity and scope. A System Design can take a few weeks, while a full-scale implementation might take several months. We provide a detailed timeline after the initial Discovery phase."
    },
    {
        question: "How do I get started with Nexark?",
        answer: "The best way to start is by booking a free, no-obligation discovery call with our team. We'll discuss your needs and explore how we can help you achieve your goals with AI."
    }
]

const FaqAccordion = dynamic(() => Promise.resolve(() => (
    <Accordion type="single" collapsible className="w-full">
        {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline">{faq.question}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base">
                {faq.answer}
            </AccordionContent>
            </AccordionItem>
        ))}
    </Accordion>
)), {
    ssr: false,
    loading: () => (
        <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
                <div key={i}>
                    <Skeleton className="h-8 w-full" />
                    <Skeleton className="h-12 w-full mt-2" />
                </div>
            ))}
        </div>
    )
});


export default function FAQPage() {
  return (
    <>
      <section className="bg-background py-20 md:py-28">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">Frequently Asked Questions</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Have questions? We have answers. If you can't find what you're looking for, feel free to contact us directly.
          </p>
        </div>
      </section>

      <section className="py-10 md:py-14 bg-card">
        <div className="container mx-auto px-4 max-w-3xl">
          <FaqAccordion />
        </div>
      </section>

      <section className="bg-background pt-10 md:pt-14 pb-20 md:pb-28">
        <div className="container mx-auto px-4 text-center">
            <div className="flex justify-center mb-12">
                <a href="https://calendly.com/your-link" target="_blank" rel="noopener noreferrer">
                    <Image
                        src="https://firebasestorage.googleapis.com/v0/b/nexarkv1.firebasestorage.app/o/Easy%20button.jpg?alt=media&token=b67571d8-5744-4993-9e29-df9dfb0ce9f0"
                        data-ai-hint="easy button"
                        alt="Abstract image representing questions"
                        width={600}
                        height={400}
                        className="rounded-lg shadow-xl"
                    />
                </a>
            </div>
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Still Have Questions?</h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              Our team is ready to help you on your AI journey. Get in touch with us for a personalized discussion.
            </p>
            <div className="mt-8">
                <Link href="/contact">
                  <ButtonCta label="Contact Us" />
                </Link>
            </div>
          </div>
      </section>
    </>
  );
}
