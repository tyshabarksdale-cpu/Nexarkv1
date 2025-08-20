
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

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

export function FaqAccordion() {
    return (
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
    );
}
