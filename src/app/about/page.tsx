
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, Target, Users, Mountain } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ButtonCta } from "@/components/ui/button-shiny";

const coreValues = [
    {
        icon: <Lightbulb className="h-8 w-8 text-primary" />,
        title: "Innovation",
        description: "We are driven by a relentless pursuit of innovation, constantly exploring new AI frontiers to deliver cutting-edge solutions."
    },
    {
        icon: <Users className="h-8 w-8 text-primary" />,
        title: "Partnership",
        description: "We build strong, collaborative relationships with our clients, acting as a true extension of their team to achieve shared success."
    },
    {
        icon: <Target className="h-8 w-8 text-primary" />,
        title: "Impact",
        description: "Our focus is on delivering tangible results. We measure our success by the real-world impact and value we create for businesses."
    }
]

export default function AboutPage() {
  return (
    <>
      <section className="bg-background py-20 md:py-28">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">About Nexark</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            We are a team of passionate AI experts, strategists, and engineers dedicated to helping businesses of all sizes unlock the transformative power of artificial intelligence.
          </p>
        </div>
      </section>

      <section className="bg-card py-20 md:py-28">
        <div className="container mx-auto px-4 flex flex-col items-center text-center">
            <div className="mb-12">
                <Image 
                    src="https://firebasestorage.googleapis.com/v0/b/nexarkv1.firebasestorage.app/o/Two%20people%20shaking%20hands.jpg?alt=media&token=535ab0ef-a700-4430-90e0-ad6ac925436b"
                    data-ai-hint="team collaboration"
                    alt="Nexark team collaborating"
                    width={600}
                    height={450}
                    className="rounded-lg shadow-xl"
                />
            </div>
            <div className="space-y-6 max-w-3xl">
                <div className="flex items-center justify-center gap-4">
                    <Mountain className="h-8 w-8 text-primary" />
                    <h2 className="font-headline text-3xl font-bold">Our Mission</h2>
                </div>
                <p className="text-muted-foreground">
                    Our mission is to democratize artificial intelligence, making it accessible, understandable, and actionable for every business. We believe that by providing clear strategic guidance and expert implementation, we can empower organizations to navigate the complexities of AI and turn its potential into a powerful competitive advantage.
                </p>
                <p className="text-muted-foreground">
                    We strive to be more than just consultants; we aim to be long-term partners in innovation, guiding our clients through every phase of their AI journey.
                </p>
            </div>
        </div>
      </section>

      <section className="bg-background py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Core Values</h2>
            <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
                The principles that guide every decision we make.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {coreValues.map((value) => (
              <Card key={value.title} className="text-center p-6 bg-card">
                <div className="flex justify-center mb-4">{value.icon}</div>
                <h3 className="font-headline text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card py-10 md:py-14">
        <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Join Us on the AI Frontier</h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              Let's explore how we can work together to build the future of your business.
            </p>
            <div className="mt-8 flex justify-center">
              <Link href="/contact">
                <ButtonCta label="Get In Touch" />
              </Link>
            </div>
          </div>
      </section>
    </>
  );
}
