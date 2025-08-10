
import { ContactForm } from "@/components/contact-form";
import { Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";
import { ButtonCta } from "@/components/ui/button-shiny";

export default function ContactPage() {
  return (
    <>
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold font-headline">Get in Touch</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              We're here to answer your questions and help you start your AI journey. Reach out to us for a no-obligation discovery call.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div className="bg-background p-8 rounded-lg shadow-lg">
                <h2 className="text-3xl font-bold font-headline mb-6">Contact Us</h2>
                <ContactForm />
            </div>
            <div className="space-y-8">
              <div>
                  <h3 className="text-2xl font-bold font-headline mb-4">Contact Information</h3>
                  <div className="space-y-4 text-muted-foreground">
                      <div className="flex items-center gap-4">
                          <Mail className="h-6 w-6 text-primary" />
                          <span>sbarksdale@nexark.ai</span>
                      </div>
                      <div className="flex items-center gap-4">
                          <Phone className="h-6 w-6 text-primary" />
                          <span>+1 (555) 123-4567</span>
                      </div>
                      <div className="flex items-center gap-4">
                          <MapPin className="h-6 w-6 text-primary" />
                          <span>123 Innovation Drive, Tech City, 12345</span>
                      </div>
                  </div>
              </div>
              <div>
                  <h3 className="text-2xl font-bold font-headline mb-4">Book a Meeting</h3>
                  <p className="text-muted-foreground mb-4">
                      The fastest way to get started is to book a free discovery call directly on our calendar.
                  </p>
                  <a href="https://calendly.com/your-link" target="_blank" rel="noopener noreferrer" className="mt-8 inline-block">
                    <ButtonCta label="Book Now" />
                  </a>
                  <div className="mt-8">
                    <a href="https://calendly.com/your-link" target="_blank" rel="noopener noreferrer">
                      <Image
                        src="https://firebasestorage.googleapis.com/v0/b/nexarkv1.firebasestorage.app/o/Easy%20button.jpg?alt=media&token=b67571d8-5744-4993-9e29-df9dfb0ce9f0"
                        alt="Easy button"
                        width={600}
                        height={400}
                        data-ai-hint="easy button"
                        className="mx-auto rounded-lg"
                      />
                      <p className="font-headline text-center mt-4 text-lg font-bold">That was easy!</p>
                    </a>
                  </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
