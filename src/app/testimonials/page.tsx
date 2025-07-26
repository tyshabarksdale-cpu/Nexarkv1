
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

const testimonials = [
    {
      name: "John Doe",
      title: "CEO, Innovate Inc.",
      avatar: "JD",
      image: "https://placehold.co/100x100.png",
      dataAiHint: "man portrait",
      text: "Nexark's AI assessment was a game-changer. We now have a clear roadmap for implementing AI that aligns perfectly with our business goals. Their team is knowledgeable, professional, and truly a partner in innovation.",
    },
    {
      name: "Jane Smith",
      title: "CTO, Tech Solutions",
      avatar: "JS",
      image: "https://placehold.co/100x100.png",
      dataAiHint: "woman portrait",
      text: "The 4-phase model Nexark employs is brilliant. It demystified the AI integration process and ensured we were involved and informed at every stage. The results have exceeded our expectations.",
    },
    {
      name: "Samuel Lee",
      title: "COO, Future Logistics",
      avatar: "SL",
      image: "https://placehold.co/100x100.png",
      dataAiHint: "man portrait",
      text: "We were hesitant about AI, but Nexark made it accessible and practical. Their insights have already led to significant operational efficiencies. I can't recommend them enough.",
    },
    {
      name: "Maria Garcia",
      title: "Marketing Director, Creative Co.",
      avatar: "MG",
      image: "https://placehold.co/100x100.png",
      dataAiHint: "woman portrait",
      text: "The team at Nexark is top-notch. They took the time to truly understand our unique challenges and delivered a custom AI solution that has transformed our marketing efforts.",
    },
    {
      name: "David Chen",
      title: "Founder, StartupX",
      avatar: "DC",
      image: "https://placehold.co/100x100.png",
      dataAiHint: "man portrait",
      text: "As a startup, we need to be nimble. Nexark provided us with an AI strategy that was not only innovative but also scalable and cost-effective. They are a crucial partner for our growth.",
    },
    {
      name: "Emily White",
      title: "VP of Operations, Global Imports",
      avatar: "EW",
      image: "https://placehold.co/100x100.png",
      dataAiHint: "woman portrait",
      text: "Nexark's expertise in AI-driven logistics optimization has been invaluable. We've seen a measurable improvement in our supply chain efficiency and a reduction in costs.",
    },
];

export default function TestimonialsPage() {
    return (
        <>
            <section className="bg-background py-20 md:py-28">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="font-headline text-4xl md:text-5xl font-bold">What Our Clients Say</h1>
                    <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                        We're proud to have partnered with innovative businesses to drive real-world results.
                    </p>
                </div>
            </section>

            <section className="py-20 md:py-28 bg-card">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {testimonials.map((testimonial) => (
                            <Card key={testimonial.name} className="flex flex-col bg-background hover:shadow-lg transition-shadow duration-300">
                                <CardContent className="pt-6 flex-grow">
                                    <p className="text-muted-foreground italic">"{testimonial.text}"</p>
                                </CardContent>
                                <CardHeader className="flex-row items-center gap-4 pt-4">
                                    <Avatar>
                                        <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint={testimonial.dataAiHint} />
                                        <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <CardTitle className="text-base font-bold">{testimonial.name}</CardTitle>
                                        <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                                    </div>
                                </CardHeader>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-primary text-primary-foreground py-20 md:py-28">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="font-headline text-3xl md:text-4xl font-bold">Ready to Be Our Next Success Story?</h2>
                    <p className="text-lg text-primary-foreground/80 mt-4 max-w-2xl mx-auto">
                        Let's explore how Nexark's AI expertise can help you achieve your business goals.
                    </p>
                    <div className="mt-8">
                        <Button asChild size="lg" variant="secondary" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                            <Link href="/contact">Book a Discovery Call</Link>
                        </Button>
                    </div>
                </div>
            </section>
        </>
    )
}
