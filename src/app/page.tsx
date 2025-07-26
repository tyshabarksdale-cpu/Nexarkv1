import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bot, ClipboardCheck, Lightbulb, Users, Newspaper } from "lucide-react";

const services = [
  {
    icon: <Lightbulb className="h-8 w-8 mb-4 text-primary" />,
    title: "AI Opportunity Assessment",
    description: "We identify and prioritize the most valuable AI use cases to drive growth and efficiency in your business.",
    link: "/services/ai-opportunity-assessment",
  },
  {
    icon: <ClipboardCheck className="h-8 w-8 mb-4 text-primary" />,
    title: "4-Phase Project Model",
    description: "Our structured approach ensures successful AI implementation from discovery to deployment and beyond.",
    link: "/services/4-phase-project-model",
  },
];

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
];

const blogPosts = [
  {
    slug: 'ai-in-2024',
    title: 'The Top 5 AI Trends to Watch in 2024',
    excerpt: 'Artificial intelligence is evolving at an unprecedented pace. From generative AI to advancements in machine learning, here are the top trends that will shape industries this year.',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'abstract technology',
    date: 'July 26, 2024'
  },
  {
    slug: 'demystifying-llms',
    title: 'Demystifying Large Language Models (LLMs)',
    excerpt: 'What are Large Language Models and how do they work? This post breaks down the core concepts behind the technology powering tools like ChatGPT.',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'network brain',
    date: 'July 22, 2024'
  },
    {
    slug: 'ai-for-smbs',
    title: 'How Small Businesses Can Leverage AI for Growth',
    excerpt: 'You don\'t need to be a tech giant to benefit from AI. Discover practical ways small and medium-sized businesses can use artificial intelligence to boost their bottom line.',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'small business',
    date: 'July 18, 2024'
  }
];


export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        <section className="bg-white dark:bg-gray-900/20 py-20 md:py-32">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="font-headline text-4xl md:text-6xl font-bold text-gray-900 dark:text-white">
                Navigate Your AI Journey with Confidence
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Nexark helps businesses leverage artificial intelligence to improve operations, drive innovation, and achieve their strategic goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Link href="/contact">Book a Discovery Call</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="#services">Learn More</Link>
                </Button>
              </div>
            </div>
            <div>
              <Image
                src="https://placehold.co/600x400.png"
                data-ai-hint="abstract technology"
                alt="AI technology abstract"
                width={600}
                height={400}
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </section>

        <section id="services" className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Core Services</h2>
              <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
                We provide end-to-end AI consulting to unlock your business's full potential.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {services.map((service) => (
                <Card key={service.title} className="text-center hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex justify-center">{service.icon}</div>
                    <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{service.description}</p>
                    <Button variant="link" asChild className="text-primary">
                      <Link href={service.link}>
                        Discover More <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white dark:bg-gray-900/20 py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">What Our Clients Say</h2>
              <p className="text-lg text-muted-foreground mt-2">
                We're proud to have partnered with innovative businesses.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.name} className="flex flex-col">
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
        
        <section id="blog" className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">From the Blog</h2>
              <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
                Explore the latest insights and trends in the world of Artificial Intelligence.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <Card key={post.slug} className="flex flex-col overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <Link href={`/blog/${post.slug}`}>
                    <Image
                      src={post.image}
                      alt={post.title}
                      width={600}
                      height={400}
                      data-ai-hint={post.dataAiHint}
                      className="w-full object-cover"
                    />
                  </Link>
                  <div className="p-6 flex flex-col flex-grow">
                    <CardTitle className="font-headline text-xl mb-2"><Link href={`/blog/${post.slug}`}>{post.title}</Link></CardTitle>
                    <p className="text-sm text-muted-foreground mb-4">{post.date}</p>
                    <CardContent className="p-0 flex-grow">
                      <p className="text-muted-foreground">{post.excerpt}</p>
                    </CardContent>
                    <div className="mt-4">
                      <Button variant="link" asChild className="text-primary p-0">
                        <Link href={`/blog/${post.slug}`}>
                          Read More <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Ready to Unlock Your AI Potential?</h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              Let's discuss how Nexark can help you achieve your business objectives. Schedule a complimentary discovery call with our experts today.
            </p>
            <div className="mt-8">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/contact">Get In Touch</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
