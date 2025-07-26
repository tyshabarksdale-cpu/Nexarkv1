
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button";
import Link from "next/link";

const faqs = [
    {
        question: "What is an AI Opportunity Assessment?",
        answer: "Our AI Opportunity Assessment is a comprehensive analysis of your business to identify and prioritize the most valuable AI use cases. We evaluate your data, processes, and strategic goals to create a roadmap for successful AI implementation."
    },
    {
        question: "How does the 4-Phase Project Model work?",
        answer: "Our 4-Phase Project Model (Discovery, Proof of Concept, Implementation, and Optimization) provides a structured path from idea to a fully functional AI solution. This methodology minimizes risk, ensures transparency, and maximizes your return on investment."
    },
    {
        question: "What kind of businesses do you work with?",
        answer: "We work with businesses of all sizes across various industries. If you are looking to leverage AI to improve efficiency, drive innovation, or create a competitive advantage, we can help."
    },
    {
        question: "How long does an AI project typically take?",
        answer: "The timeline for an AI project varies depending on its complexity and scope. A Proof of Concept can take a few weeks, while a full-scale implementation might take several months. We provide a detailed timeline after the initial Discovery phase."
    },
    {
        question: "How do I get started with Nexark?",
        answer: "The best way to start is by booking a free, no-obligation discovery call with our team. We'll discuss your needs and explore how we can help you achieve your goals with AI."
    }
]

export default function FAQPage() {
  return (
    <>
      <section className="bg-white dark:bg-gray-900/20 py-20 md:py-28">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">Frequently Asked Questions</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Have questions? We have answers. If you can't find what you're looking for, feel free to contact us directly.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 max-w-3xl">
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
        </div>
      </section>

      <section className="bg-primary text-primary-foreground py-20 md:py-28">
        <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Still Have Questions?</h2>
            <p className="text-lg text-primary-foreground/80 mt-4 max-w-2xl mx-auto">
              Our team is ready to help you on your AI journey. Get in touch with us for a personalized discussion.
            </p>
            <div className="mt-8">
              <Button asChild size="lg" variant="secondary" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
      </section>
    </>
  );
}
