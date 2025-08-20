
import { ButtonCta } from "@/components/ui/button-shiny";
import { TestimonialsGrid } from "@/components/testimonials-grid";
import Link from "next/link";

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

            <section className="py-10 bg-card">
                <div className="container mx-auto px-4">
                    <TestimonialsGrid />
                </div>
            </section>

            <section className="bg-background py-20 md:py-28">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="font-headline text-3xl md:text-4xl font-bold">Ready to Be Our Next Success Story?</h2>
                    <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
                        Let's explore how Nexark's AI expertise can help you achieve your business goals.
                    </p>
                    <div className="mt-8 flex justify-center">
                        <Link href="/contact">
                            <ButtonCta label="Book a Discovery Call" />
                        </Link>
                    </div>
                </div>
            </section>
        </>
    )
}
