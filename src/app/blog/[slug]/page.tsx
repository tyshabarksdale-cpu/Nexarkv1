
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

// Placeholder data - in a real app, you'd fetch this based on the slug
const blogPosts: { [key: string]: any } = {
  'ai-in-2024': {
    title: 'The Top 5 AI Trends to Watch in 2024',
    date: 'July 26, 2024',
    author: { name: 'Alex Johnson', title: 'AI Strategist', avatar: 'AJ' },
    image: 'https://firebasestorage.googleapis.com/v0/b/nexarkv1.firebasestorage.app/o/Ai%20Trends.jpg?alt=media&token=884b9fca-126f-4ce7-b51e-835caee862e6',
    dataAiHint: 'abstract technology',
    content: `
      <p>The year 2024 is proving to be another landmark year for Artificial Intelligence. The pace of innovation is relentless, and businesses that fail to keep up risk being left behind. In this post, we'll explore five of the most significant AI trends that are shaping industries and creating new opportunities.</p>
      <h3 class="font-headline text-2xl font-bold mt-8 mb-4">1. The Rise of Multimodal AI</h3>
      <p>We're moving beyond text-based interactions. Multimodal AI systems can understand and generate content across various formats, including text, images, audio, and video. This opens up a world of possibilities for more natural human-computer interaction, enhanced data analysis, and creative content generation. Imagine an AI that can watch a product demo video and automatically write a technical manual for it.</p>
      <h3 class="font-headline text-2xl font-bold mt-8 mb-4">2. Generative AI Gets Specialized</h3>
      <p>While general-purpose models like GPT-4 are incredibly powerful, we're seeing a trend towards smaller, specialized generative models. These models are trained on domain-specific data, making them more accurate, efficient, and cost-effective for tasks like medical diagnosis, legal contract analysis, or financial modeling. This specialization is key to unlocking practical, real-world applications of generative AI.</p>
      <h3 class="font-headline text-2xl font-bold mt-8 mb-4">3. AI-Powered Automation and Hyperautomation</h3>
      <p>Automation is not new, but AI is taking it to the next level. Hyperautomation combines AI, machine learning, and robotic process automation (RPA) to automate increasingly complex business processes. This isn't just about automating repetitive tasks; it's about creating intelligent, self-optimizing workflows that can adapt to changing conditions.</p>
      <h3 class="font-headline text-2xl font-bold mt-8 mb-4">4. The Critical Importance of AI Ethics and Governance</h3>
      <p>As AI becomes more integrated into our lives, the focus on ethics, transparency, and governance is intensifying. Businesses are under increasing pressure to ensure their AI systems are fair, unbiased, and explainable. Developing robust AI governance frameworks is no longer optional; it's a critical component of responsible AI deployment.</p>
      <h3 class="font-headline text-2xl font-bold mt-8 mb-4">5. Edge AI: Bringing Intelligence Closer to the Source</h3>
      <p>Cloud-based AI has dominated, but Edge AI is gaining momentum. This involves running AI algorithms directly on local devices, like smartphones, sensors, or factory machinery, rather than sending data to the cloud. This reduces latency, improves privacy, and enables real-time decision-making in environments with limited connectivity.</p>
      <p class="mt-8">Staying ahead of these trends is crucial for any organization looking to build a competitive advantage. At Nexark, we help businesses navigate this complex landscape, turning AI potential into tangible value.</p>
    `
  },
  'demystifying-llms': {
    title: 'Demystifying Large Language Models (LLMs)',
    date: 'July 22, 2024',
    author: { name: 'Dr. Evelyn Reed', title: 'Lead ML Engineer', avatar: 'ER' },
    image: 'https://firebasestorage.googleapis.com/v0/b/nexarkv1.firebasestorage.app/o/LLM.jpg?alt=media&token=5dc19cee-aee7-467b-9f09-519d61a6e71a',
    dataAiHint: 'network brain',
    content: `
        <p>Large Language Models, or LLMs, are the technology behind the AI revolution that has captured global attention. But what are they, really? At its core, an LLM is a type of artificial intelligence model trained on vast amounts of text data to understand and generate human-like language.</p>
        <h3 class="font-headline text-2xl font-bold mt-8 mb-4">How LLMs Learn</h3>
        <p>LLMs are built on a neural network architecture called the Transformer, introduced in 2017. They learn by analyzing patterns, grammar, context, and relationships in the training data. This process, known as pre-training, allows them to build a complex internal representation of language. They aren't just memorizing; they are learning the statistical properties of language.</p>
        <h3 class="font-headline text-2xl font-bold mt-8 mb-4">From Prediction to Generation</h3>
        <p>The fundamental task of an LLM is to predict the next word in a sequence. For example, given the phrase "The cat sat on the...", the model calculates the most probable next word is "mat". By repeatedly applying this prediction capability, LLMs can generate coherent paragraphs, articles, and conversations.</p>
        <p>This simple concept, when scaled up with billions of parameters and terabytes of data, results in the astonishing capabilities we see in models like OpenAI's GPT series, Google's Gemini, and Anthropic's Claude. They can summarize documents, translate languages, write code, and even engage in creative writing.</p>
        <h3 class="font-headline text-2xl font-bold mt-8 mb-4">Beyond the Hype: Practical Applications</h3>
        <p>The potential of LLMs in business is immense. They can power intelligent chatbots for customer service, automate content creation for marketing, analyze customer feedback at scale, and assist developers in writing code more efficiently. Understanding the fundamentals of LLMs is the first step for any business leader looking to harness this transformative technology.</p>
    `
  },
  'ai-for-smbs': {
    title: 'How Small Businesses Can Leverage AI for Growth',
    date: 'July 18, 2024',
    author: { name: 'Mark Chen', title: 'Business Development', avatar: 'MC' },
    image: 'https://firebasestorage.googleapis.com/v0/b/nexarkv1.firebasestorage.app/o/Grow%20Business%20with%20Ai.jpg?alt=media&token=419c90c1-db75-411b-9970-5b31e30e8b2f',
    dataAiHint: 'small business growth',
    content: `
        <p>Artificial Intelligence isn't just for tech behemoths with billion-dollar budgets. Today, AI tools and platforms are more accessible than ever, offering small and medium-sized businesses (SMBs) powerful capabilities to enhance operations, improve customer engagement, and drive growth.</p>
        <h3 class="font-headline text-2xl font-bold mt-8 mb-4">1. Supercharge Your Customer Service</h3>
        <p>AI-powered chatbots can handle a significant portion of customer inquiries 24/7, freeing up your team to focus on more complex issues. These aren't the clunky bots of the past; modern AI assistants can understand natural language, access order information, and provide genuinely helpful support.</p>
        <h3 class="font-headline text-2xl font-bold mt-8 mb-4">2. Automate Your Marketing Efforts</h3>
        <p>From writing email campaigns and social media posts to analyzing marketing data, AI can be a massive time-saver. Tools can help you identify your target audience, optimize ad spend, and generate creative content, allowing you to run more effective campaigns with a smaller team.</p>
        <h3 class="font-headline text-2xl font-bold mt-8 mb-4">3. Gain Deeper Business Insights</h3>
        <p>You're likely sitting on a trove of data—from sales figures to customer feedback. AI tools can analyze this data to uncover trends, predict future sales, and identify areas for improvement. This data-driven approach allows you to make smarter, more strategic business decisions.</p>
        <h3 class="font-headline text-2xl font-bold mt-8 mb-4">Getting Started</h3>
        <p>The key is to start small. Identify a specific, high-impact problem in your business that AI could help solve. You don't need a massive, all-encompassing AI strategy from day one. By taking an incremental approach, SMBs can begin to harness the power of AI and build a strong foundation for future innovation.</p>
    `
  }
};


export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug];

  if (!post) {
    // In a real app, you'd want a proper 404 page
    return <div className="container mx-auto px-4 py-20 text-center">Post not found</div>;
  }

  return (
    <>
      <article className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="mb-8">
              <Button variant="ghost" asChild>
                <Link href="/blog" className="flex items-center text-muted-foreground">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Blog
                </Link>
              </Button>
            </div>
            
            <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>
            
            <div className="flex items-center gap-4 mb-8 text-muted-foreground">
              <Avatar>
                <AvatarFallback>{post.author.avatar}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{post.author.name}</p>
                <p className="text-sm">{post.date}</p>
              </div>
            </div>

            <Image
              src={post.image}
              alt={post.title}
              width={1200}
              height={600}
              data-ai-hint={post.dataAiHint}
              className="rounded-lg shadow-lg mb-8"
            />

            <div 
              className="prose dark:prose-invert prose-lg max-w-none space-y-4"
              dangerouslySetInnerHTML={{ __html: post.content }} 
            />
          </div>
        </div>
      </article>
    </>
  );
}
