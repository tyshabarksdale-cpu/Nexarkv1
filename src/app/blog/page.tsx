
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const blogPosts = [
  {
    slug: 'ai-in-2025',
    title: 'The Top 5 AI Trends to Watch in 2025',
    excerpt: 'Artificial intelligence is evolving at an unprecedented pace. From generative AI to advancements in machine learning, here are the top trends that will shape industries this year.',
    image: 'https://firebasestorage.googleapis.com/v0/b/nexarkv1.firebasestorage.app/o/ai%20trends.jpg?alt=media&token=21719497-e572-44f9-ad7e-5e558119d811',
    dataAiHint: 'abstract technology',
    date: 'July 26, 2025'
  },
  {
    slug: 'demystifying-llms',
    title: 'Demystifying Large Language Models (LLMs)',
    excerpt: 'What are Large Language Models and how do they work? This post breaks down the core concepts behind the technology powering tools like ChatGPT.',
    image: 'https://firebasestorage.googleapis.com/v0/b/nexarkv1.firebasestorage.app/o/Demystify%20LLMs.jpg?alt=media&token=eee210e7-e831-4b64-a997-d3d77301dbb2',
    dataAiHint: 'network brain',
    date: 'July 22, 2025'
  },
    {
    slug: 'ai-for-smbs',
    title: 'How Small Businesses Can Leverage AI for Growth',
    excerpt: 'You don\'t need to be a tech giant to benefit from AI. Discover practical ways small and medium-sized businesses can use artificial intelligence to boost their bottom line.',
    image: 'https://firebasestorage.googleapis.com/v0/b/nexarkv1.firebasestorage.app/o/Grow%20Business%20with%20Ai.jpg?alt=media&token=419c90c1-db75-411b-9970-5b31e30e8b2f',
    dataAiHint: 'small business growth',
    date: 'July 18, 2025'
  }
];

export default function BlogPage() {
  return (
    <>
      <section className="bg-background py-20 md:py-28">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">From the Blog</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore the latest insights and trends in the world of Artificial Intelligence.
          </p>
        </div>
      </section>
      
      <section className="py-20 md:py-28 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Card key={post.slug} className="flex flex-col overflow-hidden hover:shadow-lg transition-shadow duration-300 bg-background">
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
    </>
  );
}
