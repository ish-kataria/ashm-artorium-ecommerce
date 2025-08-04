import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContactHero from "@/components/ContactHero";
import ContactForm from "@/components/ContactForm";
import StudioInfo from "@/components/StudioInfo";
import ContactFAQ from "@/components/ContactFAQ";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation />
      <ContactHero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>

          {/* Studio Info & FAQ */}
          <div className="space-y-8">
            <StudioInfo />
            <ContactFAQ />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
