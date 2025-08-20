
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GlowCard } from "@/components/ui/glow-card";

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

export function TestimonialsGrid() {
    return (
        <div className="grid gap-12 md:gap-8 lg:gap-12 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
                 <GlowCard key={testimonial.name} customSize glowColor="purple" className="flex flex-col bg-background transition-shadow duration-300 p-0">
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
                </GlowCard>
            ))}
        </div>
    );
}
