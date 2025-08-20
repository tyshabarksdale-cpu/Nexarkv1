
import Image from "next/image";
import Link from "next/link";
import { FaqAccordion } from "@/components/faq-accordion";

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
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Still Have Questions?</h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto mb-8">
              Our team is ready to help you get started, just press the easy button!
            </p>
            <Link href="https://calendly.com/your-link" target="_blank" rel="noopener noreferrer">
                <Image
                    src="https://firebasestorage.googleapis.com/v0/b/nexarkv1.firebasestorage.app/o/Easy%20button.jpg?alt=media&token=b67571d8-5744-4993-9e29-df9dfb0ce9f0"
                    data-ai-hint="easy button"
                    alt="Abstract image representing questions"
                    width={600}
                    height={400}
                    className="rounded-lg shadow-xl inline-block"
                />
            </Link>
          </div>
      </section>
    </>
  );
}
